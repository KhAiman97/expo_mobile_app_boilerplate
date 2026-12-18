import * as React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { Font, Radius, useTheme } from '@/theme'

export type BadgeTone = 'brand' | 'accent' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'

export function Badge({ label, tone = 'neutral' }: { label: string; tone?: BadgeTone }) {
  const { theme } = useTheme()
  const c = {
    brand: [theme.brandSoft, theme.brand],
    accent: [theme.accentSoft, theme.warning],
    success: [theme.successBg, theme.success],
    warning: [theme.warningBg, theme.warning],
    danger: [theme.dangerBg, theme.danger],
    info: [theme.infoBg, theme.info],
    neutral: [theme.background, theme.textSecondary],
  }[tone]
  return (
    <View style={[styles.badge, { backgroundColor: c[0] }]}>
      <Text style={[styles.text, { color: c[1] }]}>{label}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radius.pill, alignSelf: 'flex-start' },
  text: { fontFamily: Font.semibold, fontSize: 11 },
})
