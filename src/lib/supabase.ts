import 'react-native-url-polyfill/auto'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { createClient } from '@supabase/supabase-js'
import { env, isSupabaseConfigured } from './env'

/**
 * The shared Supabase client (anon key only; row level security is the guard).
 * When .env is missing we point at a placeholder so the app still boots and the
 * demo screens keep working with fake data. Check `isSupabaseConfigured` before
 * making real calls.
 */
export const supabase = createClient(
  isSupabaseConfigured ? env.supabaseUrl : 'https://placeholder.invalid',
  isSupabaseConfigured ? env.supabaseAnonKey : 'placeholder-anon-key',
  {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  },
)

export { isSupabaseConfigured }
