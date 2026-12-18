import { Feather } from '@expo/vector-icons'
import * as React from 'react'
import { ActivityIndicator, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native'
import { Font, HIT, Radius, useTheme } from '@/theme'
import { PressableScale } from './PressableScale'

export type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost' | 'destructive'
export type ButtonSize = 'sm' | 'md' | 'lg'
type IconName = React.ComponentProps<typeof Feather>['name']

type Props = {
  children?: string
  onPress?: () => void
  variant?: ButtonVariant
  size?: ButtonSize
  leftIcon?: IconName
  /** Icon-only button (needs `accessibilityLabel`). */
  iconOnly?: boolean
  loading?: boolean
  disabled?: boolean
  fullWidth?: boolean
  accessibilityLabel?: string
  style?: StyleProp<ViewStyle>
}

const HEIGHT: Record<ButtonSize, number> = { sm: 36, md: HIT, lg: 52 }

export function Button({
  children,
  onPress,
  variant = 'primary',
  size = 'md',
  leftIcon,
  iconOnly,
  loading,
  disabled,
  fullWidth,
  accessibilityLabel,
  style,
}: Props) {
  const { theme } = useTheme()
  const palette = {
    primary: { bg: theme.brand, fg: theme.onBrand, border: theme.brand },
    secondary: { bg: theme.brandSoft, fg: theme.brand, border: 'transparent' },
    accent: { bg: theme.accent, fg: theme.onAccent, border: theme.accent },
    outline: { bg: 'transparent', fg: theme.textPrimary, border: theme.surfaceBorder },
    ghost: { bg: 'transparent', fg: theme.brand, border: 'transparent' },
    destructive: { bg: theme.danger, fg: theme.onPrimary, border: theme.danger },
  }[variant]
  const height = HEIGHT[size]
  const inactive = disabled || loading

  return (
    <PressableScale
      onPress={onPress}
      disabled={inactive}
      accessibilityLabel={accessibilityLabel ?? children}
      accessibilityState={{ disabled: !!inactive, busy: !!loading }}
      style={[
        styles.base,
        {
          height,
          minWidth: iconOnly ? height : undefined,
          paddingHorizontal: iconOnly ? 0 : size === 'sm' ? 14 : 20,
          backgroundColor: palette.bg,
          borderColor: palette.border,
          opacity: disabled ? 0.45 : 1,
          alignSelf: fullWidth ? 'stretch' : 'flex-start',
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={palette.fg} />
      ) : (
        <View style={styles.row}>
          {leftIcon ? <Feather name={leftIcon} size={size === 'sm' ? 16 : 18} color={palette.fg} /> : null}
          {!iconOnly && children ? (
            <Text style={[styles.text, { color: palette.fg, fontSize: size === 'sm' ? 13 : 15 }]}>
              {children}
            </Text>
          ) : null}
        </View>
      )}
    </PressableScale>
  )
}

const styles = StyleSheet.create({
  base: {
    borderRadius: Radius.pill,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  text: { fontFamily: Font.semibold },
})
