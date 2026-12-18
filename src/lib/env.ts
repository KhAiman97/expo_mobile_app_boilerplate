/**
 * Reads public env vars. EXPO_PUBLIC_* values are inlined into the bundle at
 * build time, so they must be safe to ship to a phone (anon key only).
 */
export const env = {
  supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL ?? '',
  supabaseAnonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '',
}

export const isSupabaseConfigured =
  env.supabaseUrl.startsWith('http') && env.supabaseAnonKey.length > 0 && !env.supabaseUrl.includes('your-project-ref')
