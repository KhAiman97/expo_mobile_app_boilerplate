import * as React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { Font, useTheme } from '@/theme'

/** Initials avatar. Swap for expo-image when you have real photos. */
export function Avatar({ name, size = 44 }: { name: string; size?: number }) {
  const { theme } = useTheme()
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('')
  return (
    <View
      style={[styles.avatar, { width: size, height: size, borderRadius: size / 2, backgroundColor: theme.brandSoft }]}
    >
      <Text style={[styles.text, { color: theme.brand, fontSize: size * 0.38 }]}>{initials}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  avatar: { alignItems: 'center', justifyContent: 'center' },
  text: { fontFamily: Font.bold },
})
