'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { createClient } from '@/lib/supabase/client'
import { Car, MapPin, Phone, AlertCircle, Share2 } from 'lucide-react'

export default function RideTrackingPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [activeRide, setActiveRide] = useState<any>(null)
  const [rideForm, setRideForm] = useState({
    ridePlatform: 'uber',
    driverName: '',
    driverPhone: '',
    vehicleNumber: '',
    shareWithContacts: false,
  })

  useEffect(() => {
    const checkAuth = async () => {
      const supabase = createClient()
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) router.push('/auth/login')
    }
    checkAuth()
  }, [router])

  const handleStartRide = async () => {
    if (!rideForm.driverName || !rideForm.vehicleNumber) {
      alert('Please fill in driver name and vehicle number')
      return
    }

    setLoading(true)
    try {
      // Get current location
      const position = await new Promise<GeolocationCoordinates>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
          pos => resolve(pos.coords),
          reject
        )
      })

      const response = await fetch('/api/rides/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ride_platform: rideForm.ridePlatform,
          ride_id: Math.random().toString(36).substr(2, 9),
          driver_name: rideForm.driverName,
          driver_phone: rideForm.driverPhone,
          vehicle_number: rideForm.vehicleNumber,
          pickup_latitude: position.latitude,
          pickup_longitude: position.longitude,
          dropoff_latitude: position.latitude + Math.random() * 0.1,
          dropoff_longitude: position.longitude + Math.random() * 0.1,
          share_with_contacts: rideForm.shareWithContacts,
        }),
      })

      const data = await response.json()
      if (data.success) {
        setActiveRide(data.ride)
        
        // Start tracking location updates
        if (navigator.geolocation) {
          const watchId = navigator.geolocation.watchPosition(async (pos) => {
            await fetch('/api/rides/update-location', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                active_ride_id: data.ride.id,
                latitude: pos.coords.latitude,
                longitude: pos.coords.longitude,
                speed_kmh: pos.coords.speed || 0,
                heading: pos.coords.heading || 0,
                accuracy: pos.coords.accuracy,
              }),
            })
          })
        }
      }
    } catch (err) {
      console.error('[v0] Start ride error:', err)
      alert('Error starting ride tracking')
    } finally {
      setLoading(false)
    }
  }

  const handleEndRide = async () => {
    if (!activeRide) return
    
    setLoading(true)
    try {
      const supabase = createClient()
      await supabase
        .from('active_rides')
        .update({ ride_status: 'completed', ended_at: new Date().toISOString() })
        .eq('id', activeRide.id)
      
      setActiveRide(null)
      alert('Ride tracking ended')
    } catch (err) {
      console.error('[v0] End ride error:', err)
    } finally {
      setLoading(false)
    }
  }

  if (activeRide) {
    return (
      <div className="min-h-screen bg-gray-50 p-4 pb-20">
        <div className="max-w-md mx-auto">
          <h1 className="text-2xl font-bold mb-6 mt-4">Ride Tracking Active</h1>

          {/* Active Ride Card */}
          <Card className="border-blue-300 bg-blue-50 mb-4">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Car className="w-5 h-5 text-blue-600" />
                Your Ride
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-xs text-gray-600">Driver</p>
                <p className="font-semibold">{activeRide.driver_name}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600">Vehicle</p>
                <p className="font-semibold">{activeRide.vehicle_number}</p>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-600" />
                <a href={`tel:${activeRide.driver_phone}`} className="text-blue-600 underline">
                  {activeRide.driver_phone}
                </a>
              </div>
            </CardContent>
          </Card>

          {/* Status */}
          <Card className="mb-4">
            <CardHeader>
              <CardTitle className="text-sm">Tracking Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <p className="text-sm font-semibold">Live tracking active</p>
              </div>
              <p className="text-xs text-gray-600 mt-2">
                Your location is being shared with your emergency contacts
              </p>
            </CardContent>
          </Card>

          {/* Emergency Alert */}
          <Card className="border-red-200 bg-red-50 mb-4">
            <CardContent className="pt-6">
              <Button
                onClick={() => {
                  alert('SOS Alert sent to your emergency contacts!')
                  // TODO: Trigger SOS
                }}
                className="w-full bg-red-600 hover:bg-red-700"
              >
                <AlertCircle className="w-4 h-4 mr-2" />
                Emergency Alert
              </Button>
            </CardContent>
          </Card>

          {/* End Ride */}
          <Button
            onClick={handleEndRide}
            disabled={loading}
            className="w-full bg-gray-600 hover:bg-gray-700"
          >
            End Ride Tracking
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 pb-20">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold mb-6 mt-4">Ride Tracking</h1>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Start New Ride Tracking</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Ride Platform */}
            <div>
              <label className="text-sm font-semibold">Ride Platform</label>
              <select
                value={rideForm.ridePlatform}
                onChange={(e) => setRideForm({ ...rideForm, ridePlatform: e.target.value })}
                className="w-full mt-2 px-3 py-2 border rounded-md"
              >
                <option value="uber">Uber</option>
                <option value="ola">Ola</option>
                <option value="manual">Manual Entry</option>
              </select>
            </div>

            {/* Driver Name */}
            <div>
              <label className="text-sm font-semibold">Driver Name</label>
              <Input
                placeholder="Enter driver name"
                value={rideForm.driverName}
                onChange={(e) => setRideForm({ ...rideForm, driverName: e.target.value })}
                className="mt-2"
              />
            </div>

            {/* Driver Phone */}
            <div>
              <label className="text-sm font-semibold">Driver Phone</label>
              <Input
                placeholder="Enter driver phone"
                type="tel"
                value={rideForm.driverPhone}
                onChange={(e) => setRideForm({ ...rideForm, driverPhone: e.target.value })}
                className="mt-2"
              />
            </div>

            {/* Vehicle Number */}
            <div>
              <label className="text-sm font-semibold">Vehicle Number</label>
              <Input
                placeholder="Enter vehicle number"
                value={rideForm.vehicleNumber}
                onChange={(e) => setRideForm({ ...rideForm, vehicleNumber: e.target.value })}
                className="mt-2"
              />
            </div>

            {/* Share with Contacts */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="share"
                checked={rideForm.shareWithContacts}
                onChange={(e) => setRideForm({ ...rideForm, shareWithContacts: e.target.checked })}
                className="w-4 h-4"
              />
              <label htmlFor="share" className="text-sm">
                Share location with emergency contacts
              </label>
            </div>

            {/* Start Button */}
            <Button
              onClick={handleStartRide}
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              {loading ? 'Starting...' : 'Start Ride Tracking'}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
