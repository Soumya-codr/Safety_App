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

    const { contact_name, contact_phone, relationship, priority = 1, contact_user_id } = await request.json()

    // Validate: Either contact_user_id (registered user) or contact_phone
    if (!contact_user_id && (!contact_phone || contact_phone.length < 10)) {
      return NextResponse.json(
        { error: 'Either select a registered user or provide a valid phone number' },
        { status: 400 }
      )
    }

    // If contact_user_id provided, verify user exists
    if (contact_user_id) {
      const { data: contactUser } = await supabase
        .from('users')
        .select('id, email')
        .eq('id', contact_user_id)
        .single()

      if (!contactUser) {
        return NextResponse.json(
          { error: 'Invalid user selected' },
          { status: 400 }
        )
      }

      console.log(`[v0] Adding registered user as contact: ${contactUser.email}`)
    }

    const { data: contact, error: contactError } = await supabase
      .from('emergency_contacts')
      .insert({
        user_id: user.id,
        contact_name,
        contact_phone,
        relationship,
        priority,
        contact_user_id: contact_user_id || null,
      })
      .select()

    if (contactError) {
      return NextResponse.json(
        { error: contactError.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      {
        message: 'Emergency contact created successfully',
        contact: contact?.[0],
      },
      { status: 201 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: 'An error occurred while creating emergency contact' },
      { status: 500 }
    )
  }
}
