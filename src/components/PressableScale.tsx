import * as React from 'react'
import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { tap } from '@/lib/haptics'

const AnimatedPressable = Animated.createAnimatedComponent(Pressable)

type Props = Omit<PressableProps, 'style'> & {
  style?: StyleProp<ViewStyle>
  /** Scale while pressed. Default 0.96. */
  pressedScale?: number
  /** Light haptic on press. Default true. */
  haptic?: boolean
}

/** Base for every tappable thing: scale + opacity feedback and a light haptic. */
export function PressableScale({
  style,
  pressedScale = 0.96,
  haptic = true,
  onPressIn,
  onPressOut,
  onPress,
  disabled,
  ...rest
}: Props) {
  const pressed = useSharedValue(0)
  const animated = useAnimatedStyle(() => ({
    transform: [{ scale: 1 - pressed.value * (1 - pressedScale) }],
    opacity: 1 - pressed.value * 0.15,
  }))
  return (
    <AnimatedPressable
      accessibilityRole="button"
      disabled={disabled}
      onPressIn={(e) => {
        pressed.value = withTiming(1, { duration: 80 })
        onPressIn?.(e)
      }}
      onPressOut={(e) => {
        pressed.value = withTiming(0, { duration: 140 })
        onPressOut?.(e)
      }}
      onPress={(e) => {
        if (haptic) tap()
        onPress?.(e)
      }}
      style={[style, animated]}
      {...rest}
    />
  )
}
