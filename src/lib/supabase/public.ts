import { createClient } from '@supabase/supabase-js'

// Simple client for reading public data — no auth/cookie handling needed
export function createPublicClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
