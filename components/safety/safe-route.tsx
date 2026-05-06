'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { MapPin, Navigation } from 'lucide-react'
import { safeRouteAPI } from '@/lib/api/saferoute-client'

interface SafeRouteProps {
  currentLat: number
  currentLng: number
}

export default function SafeRouteComponent({ currentLat, currentLng }: SafeRouteProps) {
  const [destination, setDestination] = useState({ lat: '', lng: '' })
  const [routeType, setRouteType] = useState<'safest' | 'fastest' | 'balanced'>('safest')
  const [route, setRoute] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleCalculateRoute = async () => {
    try {
      setError('')
      setLoading(true)

      if (!destination.lat || !destination.lng) {
        setError('Please enter destination coordinates')
        setLoading(false)
        return
      }

      console.log('[v0] Calculating safe route...')

      const result = await safeRouteAPI.calculateSafeRoute({
        origin_lat: currentLat,
        origin_lng: currentLng,
        destination_lat: parseFloat(destination.lat),
        destination_lng: parseFloat(destination.lng),
        route_type: routeType,
      })

      if (result.error) {
        setError(result.error)
      } else {
        setRoute(result.safeRoute)
      }
    } catch (err) {
      console.error('[v0] Error calculating route:', err)
      setError('Failed to calculate route')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Navigation className="w-5 h-5" />
          SafeRoute Navigation
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-gray-600">
          Find the safest route to your destination based on threat analysis and safety data.
        </p>

        {error && (
          <div className="p-3 bg-red-100 border border-red-300 rounded text-red-700 text-sm">
            {error}
          </div>
        )}

        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium mb-1">Current Location</label>
            <div className="p-2 bg-gray-100 rounded text-sm">
              {currentLat.toFixed(4)}, {currentLng.toFixed(4)}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              step="0.0001"
              placeholder="Dest Lat"
              value={destination.lat}
              onChange={(e) =>
                setDestination({ ...destination, lat: e.target.value })
              }
              className="px-3 py-2 border border-gray-300 rounded-md text-sm"
            />
            <input
              type="number"
              step="0.0001"
              placeholder="Dest Lng"
              value={destination.lng}
              onChange={(e) =>
                setDestination({ ...destination, lng: e.target.value })
              }
              className="px-3 py-2 border border-gray-300 rounded-md text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Route Type</label>
            <select
              value={routeType}
              onChange={(e) =>
                setRouteType(e.target.value as 'safest' | 'fastest' | 'balanced')
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
            >
              <option value="safest">Safest (Well-lit, Populated)</option>
              <option value="fastest">Fastest (Direct)</option>
              <option value="balanced">Balanced</option>
            </select>
          </div>
        </div>

        {route && (
          <div className="p-3 bg-green-100 border border-green-300 rounded space-y-2">
            <h4 className="font-semibold text-green-900">Route Calculated</h4>
            <div className="text-sm text-green-800">
              <p>Distance: {route.total_distance_km} km</p>
              <p>Est. Time: {route.estimated_time_minutes} min</p>
              <p>
                Threat Level:{' '}
                {route.threat_score_on_route > 0.7
                  ? 'High'
                  : route.threat_score_on_route > 0.4
                    ? 'Medium'
                    : 'Low'}
              </p>
              <p>Well-lit: {route.well_lit_percentage}%</p>
            </div>
          </div>
        )}

        <Button
          onClick={handleCalculateRoute}
          disabled={loading}
          className="w-full bg-green-600 hover:bg-green-700"
          size="lg"
        >
          <MapPin className="mr-2 h-5 w-5" />
          {loading ? 'Calculating...' : 'Calculate Safe Route'}
        </Button>
      </CardContent>
    </Card>
  )
}
