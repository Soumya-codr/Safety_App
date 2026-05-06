import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { 
      ride_platform, 
      ride_id, 
      driver_name, 
      driver_phone, 
      vehicle_number,
      pickup_latitude,
      pickup_longitude,
      dropoff_latitude,
      dropoff_longitude,
      share_with_contacts
    } = await request.json()

    // Create active ride record
    const { data: ride, error } = await supabase
      .from('active_rides')
      .insert({
        user_id: user.id,
        ride_platform,
        ride_id,
        driver_name,
        driver_phone,
        vehicle_number,
        pickup_latitude,
        pickup_longitude,
        dropoff_latitude,
        dropoff_longitude,
        shared_with_contacts: share_with_contacts || false,
        ride_status: 'active',
      })
      .select()
      .single()

    if (error) {
      console.error('[v0] Error starting ride:', error)
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({ 
      success: true, 
      ride,
      message: `Ride tracking started for ${driver_name}`
    })
  } catch (err) {
    console.error('[v0] Ride start error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
