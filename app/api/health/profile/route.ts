import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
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

    const { data: profile, error: profileError } = await supabase
      .from('health_profiles')
      .select('*')
      .eq('user_id', user.id)
      .single()

    if (profileError && profileError.code !== 'PGRST116') {
      return NextResponse.json(
        { error: profileError.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      {
        profile: profile,
      },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: 'An error occurred while retrieving health profile' },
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

    const {
      blood_type,
      height_cm,
      weight_kg,
      medical_conditions = [],
      allergies = [],
      current_medications = [],
      share_in_sos = true,
    } = await request.json()

    // Upsert health profile
    const { data: profile, error: profileError } = await supabase
      .from('health_profiles')
      .upsert({
        user_id: user.id,
        blood_type,
        height_cm,
        weight_kg,
        medical_conditions,
        allergies,
        current_medications,
        share_in_sos,
      })
      .select()

    if (profileError) {
      return NextResponse.json(
        { error: profileError.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      {
        message: 'Health profile saved successfully',
        profile: profile?.[0],
      },
      { status: 201 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: 'An error occurred while saving health profile' },
      { status: 500 }
    )
  }
}
