import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'

export async function GET() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  const { data: simple, error: simpleError } = await supabase
    .from('resources')
    .select('id, title, is_published')
    .limit(3)

  const { data: withJoins, error: joinsError } = await supabase
    .from('resources')
    .select('id, title, subjects(name), reviews(rating)')
    .eq('is_published', true)
    .limit(3)

  return NextResponse.json({
    env: {
      url: process.env.NEXT_PUBLIC_SUPABASE_URL ? 'set' : 'MISSING',
      key: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? 'set' : 'MISSING',
    },
    simple: { data: simple, error: simpleError },
    withJoins: { data: withJoins, error: joinsError },
  })
}
