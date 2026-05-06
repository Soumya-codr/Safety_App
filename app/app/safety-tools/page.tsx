'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import FakeCallComponent from '@/components/safety/fake-call'
import SafeRouteComponent from '@/components/safety/safe-route'
import RideTrackingComponent from '@/components/safety/ride-tracking'

export default function SafetyToolsPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [location, setLocation] = useState({ latitude: 0, longitude: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadUser = async () => {
      try {
        const supabase = createClient()
        const { data: { session } } = await supabase.auth.getSession()

        if (!session) {
          router.push('/auth/login')
          return
        }

        setUser(session.user)

        // Get user location
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition((position) => {
            setLocation({
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
            })
          })
        }
      } catch (err) {
        console.error('[v0] Error loading user:', err)
      } finally {
        setLoading(false)
      }
    }

    loadUser()
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/app/home">
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <ArrowLeft className="w-5 h-5" />
              </button>
            </Link>
            <h1 className="text-2xl font-bold">Safety Tools</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Fake Call */}
          <FakeCallComponent />

          {/* Safe Route Navigation */}
          {location.latitude !== 0 && location.longitude !== 0 && (
            <SafeRouteComponent
              currentLat={location.latitude}
              currentLng={location.longitude}
            />
          )}

          {/* Ride Tracking */}
          <RideTrackingComponent />

          {/* Emergency SMS SOS Info */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h3 className="font-semibold text-yellow-900 mb-2">
              Offline SMS SOS
            </h3>
            <p className="text-sm text-yellow-800 mb-3">
              In areas with no data connection, you can send emergency SMS using USSD codes.
            </p>
            <div className="bg-yellow-100 p-3 rounded text-sm font-mono text-yellow-900">
              Dial: *999*{'{'}ID{'}'} to send SOS (replace ID with your emergency code)
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
