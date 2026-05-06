'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Phone, X } from 'lucide-react'
import { safeRouteAPI } from '@/lib/api/saferoute-client'

export default function FakeCallComponent() {
  const [isActive, setIsActive] = useState(false)
  const [duration, setDuration] = useState(30)
  const [error, setError] = useState('')

  const handleStartFakeCall = async () => {
    try {
      setError('')
      console.log('[v0] Starting fake call for', duration, 'seconds')
      
      const result = await safeRouteAPI.initiateFakeCall('Emergency Contact', duration)
      
      if (result.error) {
        setError(result.error)
        return
      }

      setIsActive(true)

      // Auto-end fake call after specified duration
      setTimeout(() => {
        setIsActive(false)
      }, duration * 1000)
    } catch (err) {
      console.error('[v0] Error starting fake call:', err)
      setError('Failed to initiate fake call')
    }
  }

  const handleEndCall = () => {
    setIsActive(false)
  }

  if (isActive) {
    return (
      <Card className="border-2 border-red-500 bg-red-50">
        <CardHeader>
          <CardTitle className="text-red-600">Fake Call Active</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-center py-6">
            <div className="animate-pulse">
              <Phone className="w-16 h-16 text-red-600 mx-auto mb-4" />
              <p className="text-center text-lg font-semibold text-red-600">
                Call in Progress
              </p>
            </div>
          </div>
          <Button
            onClick={handleEndCall}
            variant="destructive"
            className="w-full"
            size="lg"
          >
            <X className="mr-2 h-5 w-5" />
            End Call
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Fake Call Feature</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-gray-600">
          Get an excuse to leave an uncomfortable situation with a realistic fake call.
        </p>

        {error && (
          <div className="p-3 bg-red-100 border border-red-300 rounded text-red-700 text-sm">
            {error}
          </div>
        )}

        <div className="space-y-2">
          <label className="block text-sm font-medium">Call Duration (seconds)</label>
          <input
            type="number"
            min="10"
            max="300"
            value={duration}
            onChange={(e) => setDuration(parseInt(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>

        <Button
          onClick={handleStartFakeCall}
          className="w-full bg-blue-600 hover:bg-blue-700"
          size="lg"
        >
          <Phone className="mr-2 h-5 w-5" />
          Start Fake Call
        </Button>
      </CardContent>
    </Card>
  )
}
