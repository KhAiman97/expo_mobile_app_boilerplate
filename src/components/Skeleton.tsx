import * as React from 'react'
import { type DimensionValue, type StyleProp, type ViewStyle } from 'react-native'
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated'
import { Radius, useTheme } from '@/theme'

type Props = { width?: DimensionValue; height?: number; radius?: number; style?: StyleProp<ViewStyle> }

/** Pulsing placeholder. Build skeletons shaped like the real screen, never "Loading...". */
export function Skeleton({ width = '100%', height = 16, radius = Radius.sm, style }: Props) {
  const { theme } = useTheme()
  const opacity = useSharedValue(1)
  React.useEffect(() => {
    // Use Reanimated's Easing, NOT react-native's (that one crashes at runtime).
    opacity.value = withRepeat(withTiming(0.45, { duration: 800, easing: Easing.inOut(Easing.ease) }), -1, true)
  }, [opacity])
  const animated = useAnimatedStyle(() => ({ opacity: opacity.value }))
  return (
    <Animated.View
      style={[{ width, height, borderRadius: radius, backgroundColor: theme.skeleton }, animated, style]}
    />
  )
}
