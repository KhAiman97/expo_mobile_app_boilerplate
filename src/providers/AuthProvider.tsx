import type { Session } from '@supabase/supabase-js'
import * as React from 'react'
import { isSupabaseConfigured, supabase } from '@/lib/supabase'

type AuthValue = {
  session: Session | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<string | null>
  signOut: () => Promise<void>
}

const AuthContext = React.createContext<AuthValue>({
  session: null,
  loading: false,
  signIn: async () => 'Auth not ready',
  signOut: async () => {},
})

export const useAuth = () => React.useContext(AuthContext)

/**
 * Holds the Supabase session. The demo screens do not require sign-in; to gate
 * the app, redirect to a sign-in screen from app/_layout.tsx when `session` is null.
 */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = React.useState<Session | null>(null)
  const [loading, setLoading] = React.useState(isSupabaseConfigured)

  React.useEffect(() => {
    if (!isSupabaseConfigured) return
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })
    const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(s))
    return () => data.subscription.unsubscribe()
  }, [])

  const value = React.useMemo<AuthValue>(
    () => ({
      session,
      loading,
      signIn: async (email, password) => {
        if (!isSupabaseConfigured) return 'Supabase is not configured. Add your keys to .env.'
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        return error ? error.message : null
      },
      signOut: async () => {
        if (isSupabaseConfigured) await supabase.auth.signOut()
        setSession(null)
      },
    }),
    [session, loading],
  )
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
