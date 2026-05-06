'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { createClient } from '@/lib/supabase/client'
import { Map, MapPin, AlertTriangle, Zap } from 'lucide-react'

export default function NavigationPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [routeType, setRouteType] = useState('safest')
  const [destination, setDestination] = useState('')
  const [safeRoute, setSafeRoute] = useState<any>(null)
  const [currentLoc, setCurrentLoc] = useState<any>(null)

  useEffect(() => {
    const checkAuth = async () => {
      const supabase = createClient()
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) router.push('/auth/login')
    }
    checkAuth()

    // Get current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        setCurrentLoc({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        })
      })
    }
  }, [router])

  const handlePlanRoute = async () => {
    if (!currentLoc || !destination) {
      alert('Please provide a destination')
      return
    }

    setLoading(true)
    try {
      // For demo: use fixed destination coordinates
      const response = await fetch('/api/navigation/safe-route', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          origin_latitude: currentLoc.latitude,
          origin_longitude: currentLoc.longitude,
          destination_latitude: 28.7041 + Math.random() * 0.1,
          destination_longitude: 77.1025 + Math.random() * 0.1,
          route_type: routeType,
        }),
      })

      const data = await response.json()
      if (data.success) {
        setSafeRoute(data.route)
      }
    } catch (err) {
      console.error('[v0] Route planning error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 pb-20">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold mb-6 mt-4">Safe Navigation</h1>

        {/* Route Type Selection */}
        <Card className="mb-4">
          <CardHeader>
            <CardTitle className="text-sm">Route Preference</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex gap-2">
              <Button
                onClick={() => setRouteType('safest')}
                className={routeType === 'safest' ? 'flex-1' : 'flex-1 bg-gray-200 text-black hover:bg-gray-300'}
              >
                Safest
              </Button>
              <Button
                onClick={() => setRouteType('balanced')}
                className={routeType === 'balanced' ? 'flex-1' : 'flex-1 bg-gray-200 text-black hover:bg-gray-300'}
              >
                Balanced
              </Button>
              <Button
                onClick={() => setRouteType('fastest')}
                className={routeType === 'fastest' ? 'flex-1' : 'flex-1 bg-gray-200 text-black hover:bg-gray-300'}
              >
                Fastest
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Destination Input */}
        <Card className="mb-4">
          <CardContent className="pt-6 space-y-4">
            <div>
              <label className="text-sm font-semibold">Destination</label>
              <Input
                placeholder="Enter destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="mt-2"
              />
            </div>
            <Button
              onClick={handlePlanRoute}
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              {loading ? 'Planning Route...' : 'Plan Safe Route'}
            </Button>
          </CardContent>
        </Card>

        {/* Route Details */}
        {safeRoute && (
          <div className="space-y-4">
            {/* Threat Level */}
            <Card className={safeRoute.threat_score_on_route > 0.6 ? 'border-red-200 bg-red-50' : 'border-green-200 bg-green-50'}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm">
                  <AlertTriangle className="w-4 h-4" />
                  Threat Level
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg font-bold">
                  {safeRoute.threat_score_on_route > 0.6 ? 'HIGH' : safeRoute.threat_score_on_route > 0.3 ? 'MEDIUM' : 'LOW'}
                </p>
                <p className="text-sm text-gray-600">
                  Score: {(safeRoute.threat_score_on_route * 100).toFixed(0)}%
                </p>
              </CardContent>
            </Card>

            {/* Route Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm">
                  <Map className="w-4 h-4" />
                  Route Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-xs text-gray-600">Distance</p>
                  <p className="font-semibold">{safeRoute.total_distance_km} km</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600">Estimated Time</p>
                  <p className="font-semibold">{safeRoute.estimated_time_minutes} min</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600">Well-lit Percentage</p>
                  <p className="font-semibold">{safeRoute.well_lit_percentage}%</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600">Traffic</p>
                  <p className="font-semibold capitalize">{safeRoute.traffic_density}</p>
                </div>
              </CardContent>
            </Card>

            <Button
              onClick={() => {
                alert('Opening in maps...')
                // TODO: Open in Google Maps with the safe route
              }}
              className="w-full bg-green-600 hover:bg-green-700"
            >
              Open in Maps
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
