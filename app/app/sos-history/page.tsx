'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { ArrowLeft, AlertCircle, CheckCircle, XCircle, MapPin, Clock, Phone } from 'lucide-react'
import Link from 'next/link'

interface SOSEvent {
  id: string
  latitude: number
  longitude: number
  threat_type: string
  description?: string
  is_active: boolean
  response_status: string
  created_at: string
}

interface Notification {
  id: string
  sos_event_id: string
  recipient_phone?: string
  recipient_user_id?: string
  notification_type: string
  status: string
  message: string
  sent_at?: string
  created_at: string
}

export default function SOSHistoryPage() {
  const router = useRouter()
  const [sosEvents, setSOSEvents] = useState<SOSEvent[]>([])
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedSOS, setSelectedSOS] = useState<string | null>(null)

  useEffect(() => {
    const loadData = async () => {
      try {
        const supabase = createClient()
        const { data: { session } } = await supabase.auth.getSession()

        if (!session) {
          router.push('/auth/login')
          return
        }

        // Get all SOS events
        const { data: sosData, error: sosError } = await supabase
          .from('sos_events')
          .select('*')
          .eq('user_id', session.user.id)
          .order('created_at', { ascending: false })

        if (sosError) throw sosError
        setSOSEvents(sosData || [])

        // Get all notifications
        const { data: notifData, error: notifError } = await supabase
          .from('sos_notifications')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(50)

        if (notifError) throw notifError
        setNotifications(notifData || [])

        console.log('[v0] Loaded SOS history:', sosData?.length || 0, 'events')
        console.log('[v0] Loaded notifications:', notifData?.length || 0, 'notifications')
      } catch (err) {
        console.error('[v0] Error loading data:', err)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-600">Loading SOS history...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-3">
          <Link href="/app/home">
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <ArrowLeft className="w-5 h-5" />
            </button>
          </Link>
          <h1 className="text-2xl font-bold">SOS History</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {sosEvents.length === 0 ? (
          <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
            <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600">No SOS events yet</p>
            <p className="text-sm text-gray-500 mt-1">Your SOS history will appear here</p>
          </div>
        ) : (
          <div className="space-y-4">
            {sosEvents.map(sos => {
              const sosNotifications = notifications.filter(n => n.sos_event_id === sos.id)
              const sentCount = sosNotifications.filter(n => n.status === 'sent').length
              const pendingCount = sosNotifications.filter(n => n.status === 'pending').length

              return (
                <div
                  key={sos.id}
                  className={`bg-white rounded-lg border p-4 cursor-pointer transition hover:shadow-md ${
                    selectedSOS === sos.id ? 'border-red-500 bg-red-50' : 'border-gray-200'
                  }`}
                  onClick={() => setSelectedSOS(selectedSOS === sos.id ? null : sos.id)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3">
                      {sos.is_active ? (
                        <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 animate-pulse" />
                      ) : (
                        <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                      )}
                      <div>
                        <p className="font-semibold text-lg capitalize">{sos.threat_type}</p>
                        {sos.description && <p className="text-sm text-gray-600">{sos.description}</p>}
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${
                      sos.is_active ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                    }`}>
                      {sos.response_status === 'resolved' ? 'Resolved' : sos.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{sos.latitude.toFixed(4)}, {sos.longitude.toFixed(4)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>{new Date(sos.created_at).toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Notifications Summary */}
                  <div className="grid grid-cols-3 gap-2 p-3 bg-gray-50 rounded">
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Sent</p>
                      <p className="text-lg font-bold text-green-600">{sentCount}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Pending</p>
                      <p className="text-lg font-bold text-yellow-600">{pendingCount}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Total</p>
                      <p className="text-lg font-bold text-gray-600">{sosNotifications.length}</p>
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {selectedSOS === sos.id && sosNotifications.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <p className="font-semibold text-sm mb-3">Notifications ({sosNotifications.length})</p>
                      <div className="space-y-2 max-h-48 overflow-y-auto">
                        {sosNotifications.map(notif => (
                          <div key={notif.id} className="p-2 bg-gray-50 rounded text-xs">
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-semibold capitalize">{notif.notification_type}</span>
                              <span className={`px-2 py-0.5 rounded text-xs ${
                                notif.status === 'sent' ? 'bg-green-100 text-green-700' :
                                notif.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                                'bg-red-100 text-red-700'
                              }`}>
                                {notif.status}
                              </span>
                            </div>
                            <p className="text-gray-600 mb-1">{notif.message}</p>
                            <p className="text-gray-500">
                              {notif.recipient_phone || notif.recipient_user_id}
                            </p>
                            {notif.sent_at && (
                              <p className="text-gray-400 text-xs mt-1">
                                Sent: {new Date(notif.sent_at).toLocaleString()}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </main>
    </div>
  )
}
