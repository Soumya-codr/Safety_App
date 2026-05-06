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

    // Check if user is verified
    const { data: userProfile } = await supabase
      .from('users')
      .select('is_verified')
      .eq('id', user.id)
      .single()

    if (!userProfile?.is_verified) {
      return NextResponse.json(
        { error: 'Only verified users can report incidents' },
        { status: 403 }
      )
    }

    const {
      latitude,
      longitude,
      area_name,
      incident_type,
      severity_level = 'medium',
      description,
      is_anonymous = false,
    } = await request.json()

    // Validate required fields
    if (!latitude || !longitude || !incident_type) {
      return NextResponse.json(
        { error: 'latitude, longitude, and incident_type are required' },
        { status: 400 }
      )
    }

    const { data: incident, error: incidentError } = await supabase
      .from('incidents')
      .insert({
        reporter_id: user.id,
        latitude,
        longitude,
        area_name,
        incident_type,
        severity_level,
        description,
        is_anonymous,
        is_verified: false,
        verification_count: 0,
      })
      .select()

    if (incidentError) {
      return NextResponse.json(
        { error: incidentError.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      {
        message: 'Incident reported successfully',
        incident: incident?.[0],
      },
      { status: 201 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: 'An error occurred while reporting incident' },
      { status: 500 }
    )
  }
}
