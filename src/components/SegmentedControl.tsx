import * as React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { Font, Radius, useTheme } from '@/theme'
import { PressableScale } from './PressableScale'

type Props<T extends string> = {
  options: { value: T; label: string }[]
  value: T
  onChange: (v: T) => void
}

export function SegmentedControl<T extends string>({ options, value, onChange }: Props<T>) {
  const { theme } = useTheme()
  return (
    <View style={[styles.wrap, { backgroundColor: theme.surface, borderColor: theme.surfaceBorder }]}>
      {options.map((o) => {
        const active = o.value === value
        return (
          <PressableScale
            key={o.value}
            onPress={() => onChange(o.value)}
            pressedScale={0.97}
            accessibilityState={{ selected: active }}
            style={[styles.item, active && { backgroundColor: theme.brandSoft }]}
          >
            <Text
              numberOfLines={1}
              style={[styles.label, { color: active ? theme.brand : theme.textSecondary }]}
            >
              {o.label}
            </Text>
          </PressableScale>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', borderWidth: 1, borderRadius: Radius.pill, padding: 4 },
  item: { flex: 1, minHeight: 36, alignItems: 'center', justifyContent: 'center', borderRadius: Radius.pill },
  label: { fontFamily: Font.semibold, fontSize: 13 },
})
