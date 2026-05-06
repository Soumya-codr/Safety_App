import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { sos_event_id, contacts, buddies } = await request.json()

    // Create notification entries for contacts
    const notificationsToCreate = [
      ...contacts.map((contact: any) => ({
        sos_event_id,
        recipient_phone: contact.contact_phone,
        notification_type: 'sms',
        status: 'pending',
        message: `SOS Alert! Your emergency contact needs help. Location: https://maps.google.com/?q=${contact.latitude},${contact.longitude}`,
      })),
      ...buddies.map((buddy: any) => ({
        sos_event_id,
        recipient_user_id: buddy.user_id,
        notification_type: 'push',
        status: 'pending',
        message: `Your buddy is in danger! Check their location immediately.`,
      })),
    ]

    const { data: notifications, error } = await supabase
      .from('sos_notifications')
      .insert(notificationsToCreate)
      .select()

    if (error) {
      console.error('[v0] Error creating notifications:', error)
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({ 
      success: true, 
      notifications,
      message: 'Notifications queued for contacts and buddies'
    })
  } catch (err) {
    console.error('[v0] SOS notify error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
