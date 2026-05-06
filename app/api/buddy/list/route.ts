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

    // Get buddy pairs where user is involved
    const { data: buddyPairs, error: buddyError } = await supabase
      .from('buddy_pairs')
      .select(
        `*,
        buddy1:user_id_1(id, full_name, avatar_url),
        buddy2:user_id_2(id, full_name, avatar_url)`
      )
      .or(`user_id_1.eq.${user.id},user_id_2.eq.${user.id}`)

    if (buddyError) {
      return NextResponse.json(
        { error: buddyError.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      {
        buddies: buddyPairs,
      },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: 'An error occurred while retrieving buddy list' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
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

    const { buddy_id, action } = await request.json() // action: 'accept', 'reject', 'remove'

    if (!buddy_id || !action) {
      return NextResponse.json(
        { error: 'buddy_id and action are required' },
        { status: 400 }
      )
    }

    if (action === 'accept') {
      const { error: acceptError } = await supabase
        .from('buddy_pairs')
        .update({ status: 'active' })
        .or(`and(user_id_1.eq.${user.id},user_id_2.eq.${buddy_id}),and(user_id_1.eq.${buddy_id},user_id_2.eq.${user.id})`)

      if (acceptError) {
        return NextResponse.json(
          { error: acceptError.message },
          { status: 400 }
        )
      }
    } else if (action === 'reject' || action === 'remove') {
      const { error: deleteError } = await supabase
        .from('buddy_pairs')
        .delete()
        .or(`and(user_id_1.eq.${user.id},user_id_2.eq.${buddy_id}),and(user_id_1.eq.${buddy_id},user_id_2.eq.${user.id})`)

      if (deleteError) {
        return NextResponse.json(
          { error: deleteError.message },
          { status: 400 }
        )
      }
    }

    return NextResponse.json(
      {
        message: `Buddy request ${action}ed successfully`,
      },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: 'An error occurred while updating buddy status' },
      { status: 500 }
    )
  }
}
