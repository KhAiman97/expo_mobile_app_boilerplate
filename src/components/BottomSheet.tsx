import * as React from 'react'
import { KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, Text, View } from 'react-native'
import Animated, {
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Font, Radius, useTheme } from '@/theme'

type Props = {
  visible: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
}

/**
 * Bottom sheet: use it instead of dropdowns and alert(). Backdrop tap and the
 * Android back button close it.
 */
export function BottomSheet({ visible, onClose, title, children }: Props) {
  const { theme } = useTheme()
  const insets = useSafeAreaInsets()
  const [mounted, setMounted] = React.useState(visible)
  const progress = useSharedValue(0)

  React.useEffect(() => {
    if (visible) {
      setMounted(true)
      progress.value = withTiming(1, { duration: 260, easing: Easing.out(Easing.cubic) })
    } else {
      progress.value = withTiming(0, { duration: 200, easing: Easing.in(Easing.cubic) }, (done) => {
        if (done) runOnJS(setMounted)(false)
      })
    }
  }, [visible, progress])

  const backdrop = useAnimatedStyle(() => ({ opacity: progress.value }))
  const sheet = useAnimatedStyle(() => ({ transform: [{ translateY: (1 - progress.value) * 400 }] }))

  return (
    <Modal transparent visible={mounted} animationType="none" onRequestClose={onClose} statusBarTranslucent>
      <KeyboardAvoidingView style={styles.fill} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: theme.overlay }, backdrop]}>
          <Pressable style={styles.fill} onPress={onClose} accessibilityLabel="Close" />
        </Animated.View>
        <Animated.View
          style={[styles.sheet, { backgroundColor: theme.surface, paddingBottom: insets.bottom + 16 }, sheet]}
        >
          <View style={[styles.grabber, { backgroundColor: theme.surfaceBorder }]} />
          {title ? <Text style={[styles.title, { color: theme.textPrimary }]}>{title}</Text> : null}
          <View>{children}</View>
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  )
}

const styles = StyleSheet.create({
  fill: { flex: 1, justifyContent: 'flex-end' },
  sheet: {
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    paddingHorizontal: 20,
    paddingTop: 10,
    gap: 12,
  },
  grabber: { alignSelf: 'center', width: 40, height: 4, borderRadius: 2, marginBottom: 4 },
  title: { fontFamily: Font.bold, fontSize: 18 },
})
