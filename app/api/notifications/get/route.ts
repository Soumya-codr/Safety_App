import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get all pending notifications for this user
    const { data: notifications } = await supabase
      .from('sos_notifications')
      .select('*')
      .eq('recipient_user_id', user.id)
      .eq('status', 'pending')
      .order('created_at', { ascending: false })

    // Get all read notifications too
    const { data: allNotifications } = await supabase
      .from('sos_notifications')
      .select('*')
      .eq('recipient_user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(50)

    return NextResponse.json({
      pending: notifications || [],
      all: allNotifications || [],
      unread_count: notifications?.length || 0,
    })
  } catch (err) {
    console.error('[v0] Error fetching notifications:', err)
    return NextResponse.json(
      { error: 'Failed to fetch notifications' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { notification_id } = await request.json()

    // Mark notification as read
    const { error } = await supabase
      .from('sos_notifications')
      .update({ status: 'read' })
      .eq('id', notification_id)
      .eq('recipient_user_id', user.id)

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[v0] Error updating notification:', err)
    return NextResponse.json(
      { error: 'Failed to update notification' },
      { status: 500 }
    )
  }
}
