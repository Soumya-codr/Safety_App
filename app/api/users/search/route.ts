import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  const supabase = await createClient()

  try {
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { query } = await request.json()

    if (!query || query.length < 2) {
      return NextResponse.json(
        { error: 'Query must be at least 2 characters' },
        { status: 400 }
      )
    }

    // Search for users by email
    const { data: users } = await supabase
      .from('users')
      .select('id, email')
      .ilike('email', `%${query}%`)
      .limit(10)

    return NextResponse.json({
      users: users || [],
      message: `Found ${users?.length || 0} users`,
    })
  } catch (error) {
    console.error('[v0] User search error:', error)
    return NextResponse.json(
      { error: 'Failed to search users' },
      { status: 500 }
    )
  }
}
