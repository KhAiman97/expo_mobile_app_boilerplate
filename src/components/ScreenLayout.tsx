import { Feather } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import * as React from 'react'
import { RefreshControl, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native'
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Font, Space, Type, useTheme } from '@/theme'
import { Button } from './Button'
import { TAB_BAR_SPACE } from './TabBar'

type Props = {
  title: string
  subtitle?: string
  /** Show a back button (for pushed screens). */
  back?: boolean
  /** Right side of the header (an icon button, for example). */
  headerRight?: React.ReactNode
  /** Leave room for the floating tab bar. True on tab screens. */
  tabs?: boolean
  /** Pull-to-refresh. */
  refreshing?: boolean
  onRefresh?: () => void
  /** Pinned bottom action (thumb zone). */
  footer?: React.ReactNode
  contentStyle?: StyleProp<ViewStyle>
  children: React.ReactNode
}

const BAR = 52

/**
 * Standard screen: safe areas, large title that collapses into a compact bar
 * on scroll, pull-to-refresh, and an optional pinned footer for the primary action.
 */
export function ScreenLayout({
  title,
  subtitle,
  back,
  headerRight,
  tabs,
  refreshing,
  onRefresh,
  footer,
  contentStyle,
  children,
}: Props) {
  const { theme } = useTheme()
  const insets = useSafeAreaInsets()
  const router = useRouter()
  const scrollY = useSharedValue(0)
  const onScroll = useAnimatedScrollHandler((e) => {
    scrollY.value = e.contentOffset.y
  })

  const smallTitle = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, [30, 70], [0, 1], Extrapolation.CLAMP),
  }))
  const bar = useAnimatedStyle(() => ({
    borderBottomWidth: scrollY.value > 70 ? StyleSheet.hairlineWidth : 0,
  }))

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      <Animated.View
        style={[
          styles.bar,
          { paddingTop: insets.top, height: insets.top + BAR, backgroundColor: theme.background, borderBottomColor: theme.surfaceBorder },
          bar,
        ]}
      >
        <View style={styles.side}>
          {back ? (
            <Button variant="outline" size="sm" iconOnly leftIcon="arrow-left" accessibilityLabel="Back" onPress={() => router.back()} />
          ) : null}
        </View>
        <Animated.Text numberOfLines={1} style={[styles.smallTitle, { color: theme.textPrimary }, smallTitle]}>
          {title}
        </Animated.Text>
        <View style={[styles.side, { alignItems: 'flex-end' }]}>{headerRight}</View>
      </Animated.View>

      <Animated.ScrollView
        onScroll={onScroll}
        scrollEventThrottle={16}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        refreshControl={
          onRefresh ? (
            <RefreshControl refreshing={!!refreshing} onRefresh={onRefresh} tintColor={theme.brand} colors={[theme.brand]} progressViewOffset={insets.top + BAR} />
          ) : undefined
        }
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + BAR, paddingBottom: (tabs ? TAB_BAR_SPACE : insets.bottom + 24) + (footer ? 80 : 0) },
          contentStyle,
        ]}
      >
        <View style={styles.titleBlock}>
          <Text accessibilityRole="header" style={[Type.largeTitle, { color: theme.textPrimary }]}>
            {title}
          </Text>
          {subtitle ? <Text style={[styles.subtitle, { color: theme.textSecondary }]}>{subtitle}</Text> : null}
        </View>
        {children}
      </Animated.ScrollView>

      {footer ? (
        <View
          style={[
            styles.footer,
            { backgroundColor: theme.background, borderTopColor: theme.surfaceBorder, paddingBottom: insets.bottom + 12 },
          ]}
        >
          {footer}
        </View>
      ) : null}
    </View>
  )
}

/** Icon button for `headerRight`. */
export function HeaderIcon({
  name,
  onPress,
  label,
}: {
  name: React.ComponentProps<typeof Feather>['name']
  onPress: () => void
  label: string
}) {
  return <Button variant="ghost" size="sm" iconOnly leftIcon={name} accessibilityLabel={label} onPress={onPress} />
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  bar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Space.lg,
  },
  side: { width: 56, justifyContent: 'center' },
  smallTitle: { flex: 1, textAlign: 'center', fontFamily: Font.bold, fontSize: 16 },
  content: { paddingHorizontal: Space.lg, gap: Space.lg },
  titleBlock: { gap: 4, marginBottom: Space.xs },
  subtitle: { fontFamily: Font.medium, fontSize: 14 },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingTop: 12,
    paddingHorizontal: Space.lg,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
})
