import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { sos_event_id, contact_phones, emergency_contacts } = await request.json()

    console.log('[v0] Sending SOS SMS to contacts:', contact_phones)

    // Create SMS log entries for each contact
    const smsLogs = contact_phones.map((phone: string) => ({
      user_id: user.id,
      sos_event_id,
      recipient_phone: phone,
      message_body: `EMERGENCY SOS ALERT: I need help urgently. Check my location: https://maps.google.com/?q=emergency`,
      sms_provider: 'twilio',
      status: 'pending',
    }))

    const { data: logs, error: logsError } = await supabase
      .from('sms_logs')
      .insert(smsLogs)
      .select()

    if (logsError) {
      console.error('[v0] Error creating SMS logs:', logsError)
      return NextResponse.json({ error: logsError.message }, { status: 400 })
    }

    // TODO: Integrate with Twilio to actually send SMS
    // const twilio = require('twilio')(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN)
    // for (const phone of contact_phones) {
    //   await twilio.messages.create({
    //     body: 'EMERGENCY SOS ALERT...',
    //     from: TWILIO_PHONE_NUMBER,
    //     to: phone,
    //   })
    // }

    return NextResponse.json({
      success: true,
      smsLogsCreated: logs?.length || 0,
      message: 'SOS SMS queued for sending',
    })
  } catch (err) {
    console.error('[v0] Unexpected error:', err)
    return NextResponse.json(
      { error: 'Failed to send SOS SMS' },
      { status: 500 }
    )
  }
}
