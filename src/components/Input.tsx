import { Feather } from '@expo/vector-icons'
import * as React from 'react'
import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native'
import { Font, HIT, Radius, useTheme } from '@/theme'

type IconName = React.ComponentProps<typeof Feather>['name']

type Props = TextInputProps & {
  label?: string
  error?: string
  hint?: string
  leftIcon?: IconName
}

export const Input = React.forwardRef<TextInput, Props>(function Input(
  { label, error, hint, leftIcon, style, onFocus, onBlur, ...rest },
  ref,
) {
  const { theme } = useTheme()
  const [focused, setFocused] = React.useState(false)
  const borderColor = error ? theme.danger : focused ? theme.brand : theme.surfaceBorder
  return (
    <View style={styles.wrap}>
      {label ? <Text style={[styles.label, { color: theme.textSecondary }]}>{label}</Text> : null}
      <View style={[styles.field, { backgroundColor: theme.surface, borderColor }]}>
        {leftIcon ? <Feather name={leftIcon} size={18} color={theme.textMuted} /> : null}
        <TextInput
          ref={ref}
          placeholderTextColor={theme.textMuted}
          onFocus={(e) => {
            setFocused(true)
            onFocus?.(e)
          }}
          onBlur={(e) => {
            setFocused(false)
            onBlur?.(e)
          }}
          style={[styles.input, { color: theme.textPrimary }, style]}
          {...rest}
        />
      </View>
      {error ? (
        <Text style={[styles.note, { color: theme.danger }]}>{error}</Text>
      ) : hint ? (
        <Text style={[styles.note, { color: theme.textMuted }]}>{hint}</Text>
      ) : null}
    </View>
  )
})

const styles = StyleSheet.create({
  wrap: { gap: 6 },
  label: { fontFamily: Font.semibold, fontSize: 13 },
  field: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: Radius.md,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  input: { flex: 1, minHeight: HIT, fontFamily: Font.medium, fontSize: 15 },
  note: { fontFamily: Font.medium, fontSize: 12 },
})
