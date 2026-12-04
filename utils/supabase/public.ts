import { createClient as createSupabaseClient } from '@supabase/supabase-js'

/**
 * Cookie-free read-only Supabase client for public pages, sitemaps, and AI feeds.
 * Avoids calling next/headers cookies() so Next.js ISR (revalidate) works properly.
 */
export function createPublicClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
