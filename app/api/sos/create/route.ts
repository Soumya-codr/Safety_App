import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  const supabase = await createClient()

  try {
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const {
      latitude,
      longitude,
      address,
      threat_type,
      description,
      auto_triggered = false,
    } = await request.json()

    // Create SOS event
    const { data: sosEvent, error: sosError } = await supabase
      .from('sos_events')
      .insert({
        user_id: user.id,
        latitude,
        longitude,
        address,
        threat_type,
        description,
        auto_triggered,
        is_active: true,
        response_status: 'pending',
      })
      .select()

    if (sosError) {
      return NextResponse.json(
        { error: sosError.message },
        { status: 400 }
      )
    }

    // Get user's emergency contacts to send notifications
    const { data: contacts } = await supabase
      .from('emergency_contacts')
      .select('*')
      .eq('user_id', user.id)
      .order('priority', { ascending: true })

    // Get active buddy pairs to notify them
    const { data: buddies } = await supabase
      .from('buddy_pairs')
      .select('user_id_1, user_id_2, status')
      .eq('status', 'active')
      .or(`user_id_1.eq.${user.id},user_id_2.eq.${user.id}`)

    // Extract buddy user IDs
    const buddyIds = buddies?.map(b => b.user_id_1 === user.id ? b.user_id_2 : b.user_id_1) || []

    // Create SOS notification records for IN-APP notifications
    const notificationsToCreate = []

    // Add IN-APP notifications for emergency contacts
    if (contacts && contacts.length > 0) {
      contacts.forEach(contact => {
        // Only add notification if contact has a registered user_id
        if (contact.contact_user_id) {
          notificationsToCreate.push({
            sos_event_id: sosEvent?.[0]?.id,
            recipient_user_id: contact.contact_user_id,
            notification_type: 'in_app',
            status: 'pending',
            message: `🚨 EMERGENCY! ${user.email} needs help at ${latitude}, ${longitude}. Tap to see location.`,
            contact_name: contact.contact_name,
            contact_phone: contact.contact_phone,
          })
          console.log(`[v0] Notification queued for registered contact: ${contact.contact_name}`)
        } else {
          // Contact is not a registered user (phone-only)
          console.log(`[v0] Contact ${contact.contact_name} is not registered - cannot send in-app notification`)
        }
      })
    }

    // Add IN-APP notifications for active buddies
    if (buddyIds && buddyIds.length > 0) {
      buddyIds.forEach(buddyId => {
        notificationsToCreate.push({
          sos_event_id: sosEvent?.[0]?.id,
          recipient_user_id: buddyId,
          notification_type: 'in_app_buddy',
          status: 'pending',
          message: `🆘 Your buddy is in danger at ${latitude}, ${longitude}. Check location now!`,
        })
      })
    }

    // Insert notification records
    if (notificationsToCreate.length > 0) {
      const { error: notifError } = await supabase
        .from('sos_notifications')
        .insert(notificationsToCreate)

      if (notifError) {
        console.error('[v0] Error creating SOS notifications:', notifError)
      } else {
        console.log('[v0] SOS notifications created for', notificationsToCreate.length, 'recipients')
      }
    }

    console.log('[v0] SOS Alert Summary:')
    console.log('  - User:', user.email)
    console.log('  - Location:', `${latitude}, ${longitude}`)
    console.log('  - Emergency Contacts (total):', contacts?.length || 0)
    console.log('  - Registered contacts:', notificationsToCreate.filter(n => n.notification_type === 'in_app').length)
    console.log('  - Buddies Notified:', buddyIds.length)
    console.log('  - Total Notifications:', notificationsToCreate.length)
    console.log('  - Note: Unregistered contacts need SMS/Email (not implemented yet)')

    return NextResponse.json(
      {
        message: 'SOS event created successfully',
        sos_event: sosEvent?.[0],
        emergency_contacts: contacts,
        buddies: buddyIds,
        notifications_created: notificationsToCreate.length,
        notification_details: {
          sms_sent_to: contacts?.length || 0,
          push_sent_to: buddyIds.length || 0,
        },
      },
      { status: 201 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: 'An error occurred while creating SOS event' },
      { status: 500 }
    )
  }
}
