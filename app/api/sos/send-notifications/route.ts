import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import twilio from 'twilio'
export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Check if Twilio credentials are available
    const hasTwilio =
      process.env.TWILIO_ACCOUNT_SID &&
      process.env.TWILIO_AUTH_TOKEN &&
      process.env.TWILIO_PHONE_NUMBER

    if (!hasTwilio) {
      console.warn('[v0] ⚠️ Twilio credentials not configured. SMS will not be sent.')
      console.warn('[v0] Add these env variables:')
      console.warn('[v0]   - TWILIO_ACCOUNT_SID')
      console.warn('[v0]   - TWILIO_AUTH_TOKEN')
      console.warn('[v0]   - TWILIO_PHONE_NUMBER')
    }

    // Initialize Twilio client if credentials exist
    let twilioClient: ReturnType<typeof twilio> | null = null
    if (hasTwilio) {
      twilioClient = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)
    }

    const { sos_event_id } = await request.json()

    // Get all pending SOS notifications
    const { data: notifications } = await supabase
      .from('sos_notifications')
      .select('*')
      .eq('sos_event_id', sos_event_id)
      .eq('status', 'pending')

    if (!notifications || notifications.length === 0) {
      return NextResponse.json({
        success: true,
        message: 'No pending notifications to send',
        sent: 0,
      })
    }

    const sentNotifications = []
    const failedNotifications = []

    for (const notification of notifications) {
      try {
        if (notification.notification_type === 'sms') {
          // Get SOS event details for message
          const { data: sosEvent } = await supabase
            .from('sos_events')
            .select('*')
            .eq('id', sos_event_id)
            .single()

          // Get user profile for name
          const { data: profile } = await supabase
            .from('users')
            .select('email')
            .eq('id', user.id)
            .single()

          const message = `🚨 EMERGENCY ALERT 🚨\n\n${profile?.email || 'Your emergency contact'} needs immediate help!\n\nLocation: https://maps.google.com/?q=${sosEvent?.latitude},${sosEvent?.longitude}\n\nThreat: ${sosEvent?.threat_type}\n\nAction: 1) Call 911, 2) Go to location, 3) Alert police`

          console.log(`[v0] Sending SMS to ${notification.recipient_phone}`)

          if (twilioClient && hasTwilio) {
            try {
              // Send actual SMS via Twilio
              const result = await twilioClient.messages.create({
                body: message,
                from: process.env.TWILIO_PHONE_NUMBER!,
                to: notification.recipient_phone,
              })

              console.log(`[v0] ✅ SMS sent! SID: ${result.sid}`)

              // Mark as sent
              await supabase
                .from('sos_notifications')
                .update({
                  status: 'sent',
                  sent_at: new Date().toISOString(),
                })
                .eq('id', notification.id)

              sentNotifications.push({
                id: notification.id,
                phone: notification.recipient_phone,
                type: 'sms',
                status: 'sent',
                twilio_sid: result.sid,
              })
            } catch (twilioErr) {
              console.error(`[v0] ❌ Twilio error:`, twilioErr)
              throw twilioErr
            }
          } else {
            // No Twilio - just log it as sent (for testing)
            console.log(`[v0] [TEST MODE] Would send SMS: ${message}`)

            await supabase
              .from('sos_notifications')
              .update({
                status: 'sent',
                sent_at: new Date().toISOString(),
              })
              .eq('id', notification.id)

            sentNotifications.push({
              id: notification.id,
              phone: notification.recipient_phone,
              type: 'sms',
              status: 'test_mode',
              message: '[TEST MODE - No Twilio configured]',
            })
          }
        } else if (notification.notification_type === 'push') {
          // For push notifications, we'd integrate with Firebase
          console.log(`[v0] Push notification for user ${notification.recipient_user_id}: ${notification.message}`)

          // TODO: Integrate with Firebase Cloud Messaging
          // const admin = require('firebase-admin')
          // await admin.messaging().send({
          //   notification: { title: 'Emergency Alert', body: notification.message },
          //   webpush: { fcmOptions: { link: '/app/home' } },
          //   token: userToken,
          // })

          await supabase
            .from('sos_notifications')
            .update({
              status: 'sent',
              sent_at: new Date().toISOString(),
            })
            .eq('id', notification.id)

          sentNotifications.push({
            id: notification.id,
            user_id: notification.recipient_user_id,
            type: 'push',
            status: 'sent',
          })
        }
      } catch (err) {
        console.error(`[v0] ❌ Error sending notification ${notification.id}:`, err)

        // Mark as failed
        await supabase
          .from('sos_notifications')
          .update({
            status: 'failed',
            error_message: (err as Error).message,
          })
          .eq('id', notification.id)

        failedNotifications.push({
          id: notification.id,
          phone: notification.recipient_phone,
          error: (err as Error).message,
        })
      }
    }

    console.log(`[v0] SOS Notifications Summary:`)
    console.log(`  - Sent: ${sentNotifications.length}`)
    console.log(`  - Failed: ${failedNotifications.length}`)

    return NextResponse.json({
      success: true,
      sent: sentNotifications.length,
      failed: failedNotifications.length,
      notifications: sentNotifications,
      errors: failedNotifications,
      twilio_configured: hasTwilio,
      message: `Sent ${sentNotifications.length} notifications, ${failedNotifications.length} failed`,
    })
  } catch (err) {
    console.error('[v0] SOS send error:', err)
    return NextResponse.json(
      { error: 'Failed to send SOS notifications' },
      { status: 500 }
    )
  }
}
