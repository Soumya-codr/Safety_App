'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Car, MapPin, Phone } from 'lucide-react'
import { safeRouteAPI } from '@/lib/api/saferoute-client'

interface RideTrackingProps {
  onRideStarted?: (rideId: string) => void
}

export default function RideTrackingComponent({ onRideStarted }: RideTrackingProps) {
  const [rideData, setRideData] = useState({
    ride_platform: 'uber' as 'uber' | 'ola' | 'manual',
    driver_name: '',
    driver_phone: '',
    vehicle_number: '',
    pickup_lat: 0,
    pickup_lng: 0,
    dropoff_lat: 0,
    dropoff_lng: 0,
    shared_with_contacts: true,
  })
  const [activeRide, setActiveRide] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    loadActiveRides()
  }, [])

  const loadActiveRides = async () => {
    try {
      const result = await safeRouteAPI.getActiveRides()
      if (result.activeRides && result.activeRides.length > 0) {
        setActiveRide(result.activeRides[0])
      }
    } catch (err) {
      console.error('[v0] Error loading active rides:', err)
    }
  }

  const handleStartRideTracking = async () => {
    try {
      setError('')
      setLoading(true)

      if (!rideData.driver_name || !rideData.vehicle_number) {
        setError('Please fill in driver name and vehicle number')
        setLoading(false)
        return
      }

      console.log('[v0] Starting ride tracking...')

      const result = await safeRouteAPI.startRideTracking({
        ...rideData,
        pickup_lat: rideData.pickup_lat || 0,
        pickup_lng: rideData.pickup_lng || 0,
        dropoff_lat: rideData.dropoff_lat || 0,
        dropoff_lng: rideData.dropoff_lng || 0,
      })

      if (result.error) {
        setError(result.error)
      } else {
        setActiveRide(result.activeRide)
        onRideStarted?.(result.activeRide.id)
      }
    } catch (err) {
      console.error('[v0] Error starting ride tracking:', err)
      setError('Failed to start ride tracking')
    } finally {
      setLoading(false)
    }
  }

  if (activeRide) {
    return (
      <Card className="border-2 border-blue-500">
        <CardHeader>
          <CardTitle className="text-blue-600">Ride Being Tracked</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2 text-sm">
            <p>
              <strong>Platform:</strong> {activeRide.ride_platform.toUpperCase()}
            </p>
            <p>
              <strong>Driver:</strong> {activeRide.driver_name}
            </p>
            <p>
              <strong>Vehicle:</strong> {activeRide.vehicle_number}
            </p>
            <p>
              <strong>Status:</strong>{' '}
              <span className="text-green-600 font-semibold">
                {activeRide.ride_status}
              </span>
            </p>
            <p>
              <strong>Shared with Contacts:</strong>{' '}
              {activeRide.shared_with_contacts ? 'Yes' : 'No'}
            </p>
          </div>
          <Button variant="outline" className="w-full" onClick={loadActiveRides}>
            <MapPin className="mr-2 h-4 w-4" />
            View Location History
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Car className="w-5 h-5" />
          Ride Tracking
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-gray-600">
          Share your ride details with emergency contacts for added safety.
        </p>

        {error && (
          <div className="p-3 bg-red-100 border border-red-300 rounded text-red-700 text-sm">
            {error}
          </div>
        )}

        <div className="space-y-3">
          <select
            value={rideData.ride_platform}
            onChange={(e) =>
              setRideData({
                ...rideData,
                ride_platform: e.target.value as 'uber' | 'ola' | 'manual',
              })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
          >
            <option value="uber">Uber</option>
            <option value="ola">Ola</option>
            <option value="manual">Manual Entry</option>
          </select>

          <input
            type="text"
            placeholder="Driver Name"
            value={rideData.driver_name}
            onChange={(e) =>
              setRideData({ ...rideData, driver_name: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
          />

          <input
            type="tel"
            placeholder="Driver Phone"
            value={rideData.driver_phone}
            onChange={(e) =>
              setRideData({ ...rideData, driver_phone: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
          />

          <input
            type="text"
            placeholder="Vehicle Number (e.g., ABC 1234)"
            value={rideData.vehicle_number}
            onChange={(e) =>
              setRideData({ ...rideData, vehicle_number: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
          />

          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={rideData.shared_with_contacts}
              onChange={(e) =>
                setRideData({
                  ...rideData,
                  shared_with_contacts: e.target.checked,
                })
              }
              className="rounded"
            />
            <span className="text-sm">Share with emergency contacts</span>
          </label>
        </div>

        <Button
          onClick={handleStartRideTracking}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700"
          size="lg"
        >
          <Car className="mr-2 h-5 w-5" />
          {loading ? 'Starting...' : 'Start Ride Tracking'}
        </Button>
      </CardContent>
    </Card>
  )
}
