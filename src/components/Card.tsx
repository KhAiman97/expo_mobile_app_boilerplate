import * as React from 'react'
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native'
import { Radius, Shadow, Space, useTheme } from '@/theme'
import { PressableScale } from './PressableScale'

type Props = {
  children: React.ReactNode
  onPress?: () => void
  padded?: boolean
  style?: StyleProp<ViewStyle>
}

/** One rhythm for every card: radius 16, 1px border, soft shadow. */
export function Card({ children, onPress, padded = true, style }: Props) {
  const { theme } = useTheme()
  const base = [
    styles.card,
    { backgroundColor: theme.surface, borderColor: theme.surfaceBorder },
    padded && { padding: Space.lg },
    style,
  ]
  if (onPress) {
    return (
      <PressableScale onPress={onPress} pressedScale={0.98} style={base}>
        {children}
      </PressableScale>
    )
  }
  return <View style={base}>{children}</View>
}

const styles = StyleSheet.create({
  card: { borderRadius: Radius.lg, borderWidth: 1, ...Shadow.card },
})
