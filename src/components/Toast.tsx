import { Feather } from '@expo/vector-icons'
import * as React from 'react'
import { StyleSheet, Text } from 'react-native'
import Animated, { FadeInUp, FadeOutUp } from 'react-native-reanimated'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { success as hapticSuccess, warn as hapticWarn } from '@/lib/haptics'
import { Font, Radius, Shadow, useTheme } from '@/theme'

type ToastType = 'success' | 'error' | 'info'
type ToastState = { message: string; type: ToastType } | null

const ToastContext = React.createContext<{ showToast: (message: string, type?: ToastType) => void }>({
  showToast: () => {},
})

export const useToast = () => React.useContext(ToastContext)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme()
  const insets = useSafeAreaInsets()
  const [toast, setToast] = React.useState<ToastState>(null)
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  const showToast = React.useCallback((message: string, type: ToastType = 'info') => {
    if (timer.current) clearTimeout(timer.current)
    if (type === 'success') hapticSuccess()
    if (type === 'error') hapticWarn()
    setToast({ message, type })
    timer.current = setTimeout(() => setToast(null), 2800)
  }, [])

  const tone = toast
    ? {
        success: { bg: theme.successBg, fg: theme.success, icon: 'check-circle' as const },
        error: { bg: theme.dangerBg, fg: theme.danger, icon: 'x-circle' as const },
        info: { bg: theme.infoBg, fg: theme.info, icon: 'info' as const },
      }[toast.type]
    : null

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast && tone ? (
        <Animated.View
          entering={FadeInUp.duration(200)}
          exiting={FadeOutUp.duration(160)}
          style={[styles.toast, { top: insets.top + 12, backgroundColor: tone.bg, borderColor: tone.fg }]}
          accessibilityLiveRegion="polite"
        >
          <Feather name={tone.icon} size={20} color={tone.fg} />
          <Text style={[styles.text, { color: tone.fg }]}>{toast.message}</Text>
        </Animated.View>
      ) : null}
    </ToastContext.Provider>
  )
}

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    left: 16,
    right: 16,
    zIndex: 9999,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: Radius.md,
    borderWidth: 1,
    ...Shadow.raised,
  },
  text: { flex: 1, fontFamily: Font.semibold, fontSize: 14 },
})
