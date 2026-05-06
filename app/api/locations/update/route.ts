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

    const { latitude, longitude, accuracy, is_public = false } = await request.json()

    // Validate coordinates
    if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
      return NextResponse.json(
        { error: 'Invalid coordinates' },
        { status: 400 }
      )
    }

    // Get user preferences for location update frequency
    const { data: prefs } = await supabase
      .from('user_preferences')
      .select('location_update_frequency_seconds')
      .eq('user_id', user.id)
      .single()

    // Insert new location entry
    const { data: location, error: locationError } = await supabase
      .from('user_locations')
      .insert({
        user_id: user.id,
        latitude,
        longitude,
        accuracy,
        is_public,
      })
      .select()

    if (locationError) {
      return NextResponse.json(
        { error: locationError.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      {
        message: 'Location updated successfully',
        location: location?.[0],
        update_frequency_seconds: prefs?.location_update_frequency_seconds || 300,
      },
      { status: 201 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: 'An error occurred while updating location' },
      { status: 500 }
    )
  }
}
