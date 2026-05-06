import { createClient } from '@/lib/supabase/client'
import { useEffect, useState } from 'react'
import { Bell } from 'lucide-react'

export function NotificationBell() {
  const [unreadCount, setUnreadCount] = useState(0)
  const [notifications, setNotifications] = useState<any[]>([])
  const [showDropdown, setShowDropdown] = useState(false)

  useEffect(() => {
    fetchNotifications()
    // Poll every 5 seconds for new notifications
    const interval = setInterval(fetchNotifications, 5000)
    return () => clearInterval(interval)
  }, [])

  const fetchNotifications = async () => {
    try {
      const res = await fetch('/api/notifications/get')
      const data = await res.json()
      setUnreadCount(data.unread_count)
      setNotifications(data.pending || [])
      console.log('[v0] Notifications fetched:', data.unread_count, 'unread')
    } catch (err) {
      console.error('[v0] Error fetching notifications:', err)
    }
  }

  const markAsRead = async (id: string) => {
    try {
      await fetch('/api/notifications/get', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notification_id: id }),
      })
      fetchNotifications()
    } catch (err) {
      console.error('[v0] Error marking as read:', err)
    }
  }

  return (
    <div className="relative">
      {/* Bell Icon */}
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className="relative p-2 hover:bg-gray-100 rounded-lg"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {showDropdown && (
        <div className="absolute right-0 top-12 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
          <div className="p-4 border-b border-gray-200">
            <h3 className="font-semibold text-sm">Alerts ({unreadCount})</h3>
          </div>

          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-4 text-center text-gray-500 text-sm">
                No alerts
              </div>
            ) : (
              notifications.map((notif) => (
                <div
                  key={notif.id}
                  className="p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                  onClick={() => markAsRead(notif.id)}
                >
                  <p className="text-sm font-medium text-gray-900">
                    {notif.message}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(notif.created_at).toLocaleTimeString()}
                  </p>
                </div>
              ))
            )}
          </div>

          <div className="p-4 border-t border-gray-200 text-center">
            <button
              onClick={() => setShowDropdown(false)}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
