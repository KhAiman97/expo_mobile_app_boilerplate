import AsyncStorage from '@react-native-async-storage/async-storage'
import * as React from 'react'
import { useColorScheme } from 'react-native'
import { darkTheme, lightTheme, type AppTheme } from './tokens'

type Preference = 'system' | 'light' | 'dark'

type ThemeContextValue = {
  theme: AppTheme
  isDark: boolean
  preference: Preference
  setPreference: (p: Preference) => void
}

const STORAGE_KEY = '@app_theme_preference'

const ThemeContext = React.createContext<ThemeContextValue>({
  theme: lightTheme,
  isDark: false,
  preference: 'system',
  setPreference: () => {},
})

export function useTheme() {
  return React.useContext(ThemeContext)
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const system = useColorScheme()
  const [preference, setPreferenceState] = React.useState<Preference>('system')

  React.useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((v) => {
      if (v === 'light' || v === 'dark' || v === 'system') setPreferenceState(v)
    })
  }, [])

  const setPreference = React.useCallback((p: Preference) => {
    setPreferenceState(p)
    AsyncStorage.setItem(STORAGE_KEY, p)
  }, [])

  const isDark = preference === 'system' ? system === 'dark' : preference === 'dark'
  const value = React.useMemo(
    () => ({ theme: isDark ? darkTheme : lightTheme, isDark, preference, setPreference }),
    [isDark, preference, setPreference],
  )
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
