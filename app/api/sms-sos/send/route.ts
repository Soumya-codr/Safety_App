import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { sos_event_id, recipient_phones, message } = await request.json()

    // Create SMS log entries
    const smsLogs = recipient_phones.map((phone: string) => ({
      user_id: user.id,
      sos_event_id,
      recipient_phone: phone,
      message_body: message,
      sms_provider: 'twilio',
      status: 'pending',
    }))

    const { data: logs, error } = await supabase
      .from('sms_logs')
      .insert(smsLogs)
      .select()

    if (error) {
      console.error('[v0] Error creating SMS logs:', error)
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    // TODO: Integrate with Twilio to actually send SMS
    // For now, we're just logging the intent
    console.log('[v0] SMS SOS would be sent to:', recipient_phones)

    return NextResponse.json({ 
      success: true, 
      logs,
      message: `SMS queued for ${recipient_phones.length} recipients`
    })
  } catch (err) {
    console.error('[v0] SMS SOS error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
