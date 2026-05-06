'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { createClient } from '@/lib/supabase/client'
import { safeRouteAPI } from '@/lib/api/saferoute-client'
import { AlertCircle, MapPin, Heart, Users, Shield, Bell } from 'lucide-react'
import { NotificationBell } from '@/components/notifications/notification-bell'

export default function HomePage() {
  const router = useRouter()
  const [user, setUser] = useState(null)
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null)
  const [sosActive, setSosActive] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadUserData = async () => {
      try {
        console.log('[v0] Loading home page data...')
        const supabase = createClient()
        const {
          data: { session },
        } = await supabase.auth.getSession()
        
        if (session?.user) {
          setUser(session.user)
          console.log('[v0] User loaded:', session.user.email)
        }
      } catch (err) {
        console.error('[v0] Error loading user:', err)
      } finally {
        setLoading(false)
      }
    }

    loadUserData()

    // Get user location
    if (navigator.geolocation) {
      navigator.geolocation.watchPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          })

          // Send location to backend
          safeRouteAPI.updateLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
          }).catch(err => console.error('[v0] Error updating location:', err))
        },
        (err) => console.error('[v0] Geolocation error:', err)
      )
    }
  }, [router])

  const handleSOS = async () => {
    if (!location) {
      alert('Waiting for location...')
      return
    }

    setSosActive(true)
    try {
      console.log('[v0] Creating SOS event...')
      const result = await safeRouteAPI.createSOS({
        latitude: location.latitude,
        longitude: location.longitude,
        threat_type: 'emergency',
        description: 'User triggered emergency SOS',
      })

      if (result.error) {
        console.error('[v0] SOS creation error:', result.error)
        alert(`Error: ${result.error}`)
        setSosActive(false)
        return
      }

      console.log('[v0] SOS created:', result.sos_event)
      console.log('[v0] Sending notifications to', result.notifications_created, 'recipients')

      // Now send notifications to all contacts and buddies
      const notifResult = await fetch('/api/sos/send-notifications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sos_event_id: result.sos_event?.id,
        }),
      })

      const notifData = await notifResult.json()
      console.log('[v0] Notifications sent:', notifData)

      // Show detailed alert
      const message = `🚨 SOS ACTIVATED!\n\n✓ Emergency contacts notified: ${result.notification_details?.sms_sent_to || 0}\n✓ Buddies alerted: ${result.notification_details?.push_sent_to || 0}\n✓ Location shared\n\nStay safe!`
      alert(message)

      // Show confirmation for 3 seconds
      setTimeout(() => setSosActive(false), 3000)
    } catch (err) {
      console.error('[v0] SOS error:', err)
      alert('Failed to send SOS. Please try again.')
      setSosActive(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">SafeRoute</h1>
          <p className="text-sm opacity-90">Welcome, {user?.user_metadata?.full_name}</p>
        </div>
        <NotificationBell />
      </div>

      <div className="p-4 space-y-4 max-w-md mx-auto">
        {/* SOS Button */}
        <Card className={`border-4 ${sosActive ? 'border-red-500 bg-red-50' : 'border-red-300'}`}>
          <CardContent className="p-6">
            <button
              onClick={handleSOS}
              disabled={!location}
              className={`w-full h-32 rounded-full flex items-center justify-center font-bold text-white text-lg transition ${
                sosActive
                  ? 'bg-red-600 animate-pulse'
                  : 'bg-red-500 hover:bg-red-600 active:scale-95'
              } ${!location ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <div className="text-center">
                <AlertCircle className="w-12 h-12 mx-auto mb-2" />
                <div>{sosActive ? 'SOS SENT!' : 'EMERGENCY SOS'}</div>
              </div>
            </button>
            <p className="text-center text-xs text-gray-500 mt-3">
              {location
                ? `Location: ${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}`
                : 'Getting location...'}
            </p>
          </CardContent>
        </Card>

        {/* Quick Actions Grid */}
        <div className="grid grid-cols-2 gap-3">
          <Card
            className="cursor-pointer hover:shadow-md transition"
            onClick={() => router.push('/app/sos-history')}
          >
            <CardContent className="p-4 text-center">
              <AlertCircle className="w-8 h-8 mx-auto mb-2 text-red-500" />
              <div className="text-sm font-semibold">SOS History</div>
            </CardContent>
          </Card>

          <Card
            className="cursor-pointer hover:shadow-md transition"
            onClick={() => router.push('/app/contacts')}
          >
            <CardContent className="p-4 text-center">
              <Heart className="w-8 h-8 mx-auto mb-2 text-red-500" />
              <div className="text-sm font-semibold">Emergency Contacts</div>
            </CardContent>
          </Card>

          <Card
            className="cursor-pointer hover:shadow-md transition"
            onClick={() => router.push('/app/buddies')}
          >
            <CardContent className="p-4 text-center">
              <Users className="w-8 h-8 mx-auto mb-2 text-blue-500" />
              <div className="text-sm font-semibold">Buddies</div>
            </CardContent>
          </Card>

          <Card
            className="cursor-pointer hover:shadow-md transition"
            onClick={() => router.push('/app/incidents')}
          >
            <CardContent className="p-4 text-center">
              <Shield className="w-8 h-8 mx-auto mb-2 text-yellow-500" />
              <div className="text-sm font-semibold">Incidents</div>
            </CardContent>
          </Card>

          <Card
            className="cursor-pointer hover:shadow-md transition"
            onClick={() => router.push('/app/health')}
          >
            <CardContent className="p-4 text-center">
              <MapPin className="w-8 h-8 mx-auto mb-2 text-green-500" />
              <div className="text-sm font-semibold">Health</div>
            </CardContent>
          </Card>

          <Card
            className="cursor-pointer hover:shadow-md transition"
            onClick={() => router.push('/app/safety-tools')}
          >
            <CardContent className="p-4 text-center">
              <Shield className="w-8 h-8 mx-auto mb-2 text-purple-500" />
              <div className="text-sm font-semibold">Safety Tools</div>
            </CardContent>
          </Card>
        </div>

        {/* Location Status */}
        <Card className="bg-blue-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="w-4 h-4 text-blue-600" />
              <span className="text-gray-700">
                {location
                  ? 'Location tracking active'
                  : 'Enabling location tracking...'}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Logout Button */}
        <Button
          onClick={async () => {
            await safeRouteAPI.logout()
            router.push('/auth/login')
          }}
          variant="outline"
          className="w-full"
        >
          Sign Out
        </Button>
      </div>
    </div>
  )
}
