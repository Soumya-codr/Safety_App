import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const supabase = await createClient()

  try {
    const { searchParams } = new URL(request.url)
    const latitude = parseFloat(searchParams.get('latitude') || '0')
    const longitude = parseFloat(searchParams.get('longitude') || '0')
    const radius = parseInt(searchParams.get('radius') || '5000') // Default 5km radius

    // Get threat scores within radius (simplified - using static radius)
    // In production, use PostGIS for geospatial queries
    const latRange = radius / 111000 // Convert meters to degrees (rough)
    const lonRange = radius / (111000 * Math.cos((latitude * Math.PI) / 180))

    const { data: threatScores, error: threatError } = await supabase
      .from('threat_scores')
      .select('*')
      .gte('location_latitude', latitude - latRange)
      .lte('location_latitude', latitude + latRange)
      .gte('location_longitude', longitude - lonRange)
      .lte('location_longitude', longitude + lonRange)

    if (threatError) {
      return NextResponse.json(
        { error: threatError.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      {
        message: 'Threat scores retrieved successfully',
        threat_scores: threatScores,
        center: { latitude, longitude },
        radius_meters: radius,
      },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: 'An error occurred while retrieving threat scores' },
      { status: 500 }
    )
  }
}
