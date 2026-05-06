'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { safeRouteAPI } from '@/lib/api/saferoute-client'
import { Plus, Check, X, Users } from 'lucide-react'
import type { BuddyPair } from '@/lib/types/saferoute'

export default function BuddiesPage() {
  const router = useRouter()
  const [buddies, setBuddies] = useState<BuddyPair[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [buddyId, setBuddyId] = useState('')

  useEffect(() => {
    loadBuddies()
  }, [])

  const loadBuddies = async () => {
    try {
      const result = await safeRouteAPI.getBuddies()
      if (result.buddies) {
        setBuddies(result.buddies)
      }
    } catch (err) {
      console.error('Failed to load buddies:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleAddBuddy = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const result = await safeRouteAPI.requestBuddy({
        buddy_user_id: buddyId,
        can_see_location: true,
        receive_alerts: true,
      })

      if (result.error) {
        alert(`Error: ${result.error}`)
      } else {
        setBuddyId('')
        setShowForm(false)
        loadBuddies()
      }
    } catch (err) {
      alert('Failed to send buddy request')
    }
  }

  const handleBuddyAction = async (buddyId: string, action: 'accept' | 'reject' | 'remove') => {
    try {
      await safeRouteAPI.updateBuddyStatus(buddyId, action)
      loadBuddies()
    } catch (err) {
      alert(`Failed to ${action} buddy request`)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Buddy System</h1>
          <p className="text-sm opacity-90">Share safety with trusted friends</p>
        </div>
        <button
          onClick={() => router.back()}
          className="text-2xl"
        >
          ←
        </button>
      </div>

      <div className="p-4 space-y-4 max-w-md mx-auto">
        {/* Add Buddy Button */}
        <Button onClick={() => setShowForm(!showForm)} className="w-full bg-green-600 hover:bg-green-700">
          <Plus className="w-4 h-4 mr-2" />
          Add Buddy
        </Button>

        {/* Add Buddy Form */}
        {showForm && (
          <Card>
            <CardContent className="p-4">
              <form onSubmit={handleAddBuddy} className="space-y-3">
                <div>
                  <label className="text-sm font-medium">Friend&apos;s User ID</label>
                  <Input
                    value={buddyId}
                    onChange={(e) => setBuddyId(e.target.value)}
                    placeholder="Enter friend's user ID"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">Ask your friend to share their user ID</p>
                </div>

                <div className="flex gap-2">
                  <Button type="submit" className="flex-1 bg-green-600 hover:bg-green-700">
                    Send Request
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setShowForm(false)}
                    variant="outline"
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Buddies List */}
        {loading ? (
          <div className="text-center text-gray-500">Loading buddies...</div>
        ) : buddies.length === 0 ? (
          <Card className="bg-blue-50">
            <CardContent className="p-4 text-center text-sm">
              <Users className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No buddies yet. Invite a friend to stay connected!</p>
            </CardContent>
          </Card>
        ) : (
          buddies.map((buddy) => (
            <Card key={buddy.id}>
              <CardContent className="p-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-semibold">Buddy {buddy.user_id_1 === buddy.user_id_2 ? '(You)' : ''}</div>
                      <div className={`text-xs font-medium ${
                        buddy.status === 'active' ? 'text-green-600' : 'text-yellow-600'
                      }`}>
                        {buddy.status.charAt(0).toUpperCase() + buddy.status.slice(1)}
                      </div>
                    </div>
                  </div>

                  <div className="text-xs text-gray-600 space-y-1">
                    <p>📍 Location: {buddy.can_see_location ? 'Visible' : 'Hidden'}</p>
                    <p>🔔 Alerts: {buddy.receive_alerts ? 'Enabled' : 'Disabled'}</p>
                  </div>

                  {buddy.status === 'pending' && (
                    <div className="flex gap-2 mt-3">
                      <Button
                        onClick={() => handleBuddyAction(buddy.user_id_1 === buddy.user_id_2 ? buddy.user_id_2 : buddy.user_id_1, 'accept')}
                        size="sm"
                        className="flex-1 bg-green-600 hover:bg-green-700"
                      >
                        <Check className="w-4 h-4 mr-1" />
                        Accept
                      </Button>
                      <Button
                        onClick={() => handleBuddyAction(buddy.user_id_1 === buddy.user_id_2 ? buddy.user_id_2 : buddy.user_id_1, 'reject')}
                        size="sm"
                        variant="outline"
                      >
                        <X className="w-4 h-4 mr-1" />
                        Reject
                      </Button>
                    </div>
                  )}

                  {buddy.status === 'active' && (
                    <Button
                      onClick={() => handleBuddyAction(buddy.user_id_1 === buddy.user_id_2 ? buddy.user_id_2 : buddy.user_id_1, 'remove')}
                      size="sm"
                      variant="outline"
                      className="w-full text-red-600 border-red-200"
                    >
                      Remove Buddy
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
