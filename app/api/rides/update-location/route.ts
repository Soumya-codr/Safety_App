import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { active_ride_id, latitude, longitude, speed_kmh, heading, accuracy } = await request.json()

    // Update active ride location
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
      console.error('[v0] Error updating ride location:', error)
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({ 
      success: true, 
      trackingLog,
      message: 'Ride location updated'
    })
  } catch (err) {
    console.error('[v0] Ride location update error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
