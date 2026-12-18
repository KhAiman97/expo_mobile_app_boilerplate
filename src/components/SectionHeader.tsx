import * as React from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { Font, useTheme } from '@/theme'

type Props = { title: string; actionLabel?: string; onAction?: () => void }

export function SectionHeader({ title, actionLabel, onAction }: Props) {
  const { theme } = useTheme()
  return (
    <View style={styles.row}>
      <Text accessibilityRole="header" style={[styles.title, { color: theme.textPrimary }]}>
        {title}
      </Text>
      {actionLabel ? (
        <Pressable onPress={onAction} hitSlop={12}>
          <Text style={[styles.action, { color: theme.brand }]}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  title: { fontFamily: Font.bold, fontSize: 17 },
  action: { fontFamily: Font.semibold, fontSize: 13 },
})
