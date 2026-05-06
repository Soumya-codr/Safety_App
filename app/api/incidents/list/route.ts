import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const supabase = await createClient()

  try {
    const { searchParams } = new URL(request.url)
    const latitude = searchParams.get('latitude')
    const longitude = searchParams.get('longitude')
    const radius = parseInt(searchParams.get('radius') || '5000')
    const limit = parseInt(searchParams.get('limit') || '50')

    if (!latitude || !longitude) {
      return NextResponse.json(
        { error: 'latitude and longitude are required' },
        { status: 400 }
      )
    }

    const lat = parseFloat(latitude)
    const lon = parseFloat(longitude)
    const latRange = radius / 111000
    const lonRange = radius / (111000 * Math.cos((lat * Math.PI) / 180))

    const { data: incidents, error: incidentsError } = await supabase
      .from('incidents')
      .select(
        `id, latitude, longitude, area_name, incident_type, severity_level, 
         description, is_verified, verification_count, created_at, 
         reporter:reporter_id(id, full_name)`
      )
      .gte('latitude', lat - latRange)
      .lte('latitude', lat + latRange)
      .gte('longitude', lon - lonRange)
      .lte('longitude', lon + lonRange)
      .order('created_at', { ascending: false })
      .limit(limit)

    if (incidentsError) {
      return NextResponse.json(
        { error: incidentsError.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      {
        incidents: incidents,
        center: { latitude: lat, longitude: lon },
        radius_meters: radius,
      },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: 'An error occurred while retrieving incidents' },
      { status: 500 }
    )
  }
}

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

    const { incident_id } = await request.json()

    if (!incident_id) {
      return NextResponse.json(
        { error: 'incident_id is required' },
        { status: 400 }
      )
    }

    // Check if already verified by this user
    const { data: existing } = await supabase
      .from('incident_verifications')
      .select('id')
      .eq('incident_id', incident_id)
      .eq('user_id', user.id)
      .single()

    if (existing) {
      return NextResponse.json(
        { error: 'You have already verified this incident' },
        { status: 409 }
      )
    }

    // Add verification
    const { error: verifyError } = await supabase
      .from('incident_verifications')
      .insert({
        incident_id,
        user_id: user.id,
        verified: true,
      })

    if (verifyError) {
      return NextResponse.json(
        { error: verifyError.message },
        { status: 400 }
      )
    }

    // Update incident verification count
    const { data: currentIncident } = await supabase
      .from('incidents')
      .select('verification_count')
      .eq('id', incident_id)
      .single()

    await supabase
      .from('incidents')
      .update({
        verification_count: (currentIncident?.verification_count || 0) + 1,
        is_verified: (currentIncident?.verification_count || 0) + 1 >= 3, // Mark verified after 3 verifications
      })
      .eq('id', incident_id)

    return NextResponse.json(
      {
        message: 'Incident verified successfully',
      },
      { status: 201 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: 'An error occurred while verifying incident' },
      { status: 500 }
    )
  }
}
