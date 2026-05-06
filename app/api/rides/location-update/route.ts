import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { active_ride_id, latitude, longitude, speed_kmh, heading, accuracy } =
      await request.json()

    console.log('[v0] Recording ride location:', { latitude, longitude })

    const { data: trackingLog, error } = await supabase
      .from('ride_tracking_logs')
      .insert({
        active_ride_id,
        user_id: user.id,
        latitude,
        longitude,
        speed_kmh,
        heading,
        accuracy,
      })
      .select()
      .single()

    if (error) {
      console.error('[v0] Error recording tracking log:', error)
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({
      success: true,
      trackingLog,
    })
  } catch (err) {
    console.error('[v0] Unexpected error:', err)
    return NextResponse.json(
      { error: 'Failed to record location' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const searchParams = request.nextUrl.searchParams
    const activeRideId = searchParams.get('active_ride_id')

    if (!activeRideId) {
      return NextResponse.json(
        { error: 'active_ride_id is required' },
        { status: 400 }
      )
    }

    const { data: logs, error } = await supabase
      .from('ride_tracking_logs')
      .select('*')
      .eq('active_ride_id', activeRideId)
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(100)

    if (error) {
      console.error('[v0] Error fetching tracking logs:', error)
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({
      success: true,
      logs,
      count: logs?.length || 0,
    })
  } catch (err) {
    console.error('[v0] Unexpected error:', err)
    return NextResponse.json(
      { error: 'Failed to fetch tracking logs' },
      { status: 500 }
    )
  }
}
