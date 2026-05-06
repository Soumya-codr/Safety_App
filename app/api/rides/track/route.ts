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
      pickup_lat,
      pickup_lng,
      dropoff_lat,
      dropoff_lng,
      shared_with_contacts,
    } = await request.json()

    console.log('[v0] Starting ride tracking for user:', user.id)

    const { data: activeRide, error } = await supabase
      .from('active_rides')
      .insert({
        user_id: user.id,
        ride_platform,
        ride_id,
        driver_name,
        driver_phone,
        vehicle_number,
        pickup_latitude: pickup_lat,
        pickup_longitude: pickup_lng,
        dropoff_latitude: dropoff_lat,
        dropoff_longitude: dropoff_lng,
        shared_with_contacts: shared_with_contacts || false,
        ride_status: 'active',
      })
      .select()
      .single()

    if (error) {
      console.error('[v0] Error creating active ride:', error)
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({
      success: true,
      activeRide,
      message: 'Ride tracking started',
    })
  } catch (err) {
    console.error('[v0] Unexpected error:', err)
    return NextResponse.json(
      { error: 'Failed to start ride tracking' },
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

    const { data: activeRides, error } = await supabase
      .from('active_rides')
      .select('*')
      .eq('user_id', user.id)
      .eq('ride_status', 'active')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('[v0] Error fetching active rides:', error)
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({
      success: true,
      activeRides,
      count: activeRides?.length || 0,
    })
  } catch (err) {
    console.error('[v0] Unexpected error:', err)
    return NextResponse.json(
      { error: 'Failed to fetch active rides' },
      { status: 500 }
    )
  }
}
