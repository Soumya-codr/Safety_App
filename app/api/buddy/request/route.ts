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

    const { buddy_user_id, can_see_location = true, receive_alerts = true } = await request.json()

    if (!buddy_user_id) {
      return NextResponse.json(
        { error: 'buddy_user_id is required' },
        { status: 400 }
      )
    }

    if (buddy_user_id === user.id) {
      return NextResponse.json(
        { error: 'Cannot add yourself as a buddy' },
        { status: 400 }
      )
    }

    // Check if buddy exists
    const { data: buddyUser } = await supabase
      .from('users')
      .select('id')
      .eq('id', buddy_user_id)
      .single()

    if (!buddyUser) {
      return NextResponse.json(
        { error: 'Buddy user not found' },
        { status: 404 }
      )
    }

    // Create buddy pair (ensure consistent ordering)
    const [userId1, userId2] = user.id < buddy_user_id ? [user.id, buddy_user_id] : [buddy_user_id, user.id]

    const { data: buddy, error: buddyError } = await supabase
      .from('buddy_pairs')
      .insert({
        user_id_1: userId1,
        user_id_2: userId2,
        status: 'pending',
        can_see_location,
        receive_alerts,
      })
      .select()

    if (buddyError) {
      if (buddyError.message.includes('duplicate')) {
        return NextResponse.json(
          { error: 'Buddy request already exists' },
          { status: 409 }
        )
      }
      return NextResponse.json(
        { error: buddyError.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      {
        message: 'Buddy request created successfully',
        buddy: buddy?.[0],
      },
      { status: 201 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: 'An error occurred while creating buddy request' },
      { status: 500 }
    )
  }
}
