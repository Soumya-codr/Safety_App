import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { caller_name = 'Emergency Call', duration_seconds = 30 } = await request.json()

    // Create fake call record
    const { data: fakeCall, error } = await supabase
      .from('fake_calls')
      .insert({
        user_id: user.id,
        caller_name,
        call_duration_seconds: duration_seconds,
        is_active: true,
        start_time: new Date().toISOString(),
      })
      .select()
      .single()

    if (error) {
      console.error('[v0] Error creating fake call:', error)
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    // Auto-end the call after specified duration
    setTimeout(async () => {
      await supabase
        .from('fake_calls')
        .update({
          is_active: false,
          end_time: new Date().toISOString(),
        })
        .eq('id', fakeCall.id)
    }, duration_seconds * 1000)

    return NextResponse.json({ 
      success: true, 
      fakeCall,
      message: `Fake call from ${caller_name} started for ${duration_seconds} seconds`
    })
  } catch (err) {
    console.error('[v0] Fake call error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
