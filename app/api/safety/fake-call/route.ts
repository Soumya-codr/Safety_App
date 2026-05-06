import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { caller_name, duration_seconds } = await request.json()

    console.log('[v0] Creating fake call for user:', user.id)

    const { data: fakeCall, error } = await supabase
      .from('fake_calls')
      .insert({
        user_id: user.id,
        caller_name: caller_name || 'Emergency Call',
        is_active: true,
        start_time: new Date().toISOString(),
        call_duration_seconds: duration_seconds || 30,
      })
      .select()
      .single()

    if (error) {
      console.error('[v0] Error creating fake call:', error)
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({
      success: true,
      fakeCall,
      message: 'Fake call initiated',
    })
  } catch (err) {
    console.error('[v0] Unexpected error:', err)
    return NextResponse.json(
      { error: 'Failed to create fake call' },
      { status: 500 }
    )
  }
}
