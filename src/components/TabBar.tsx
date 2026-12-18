import { Feather } from '@expo/vector-icons'
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs'
import * as React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Font, Radius, Shadow, useTheme } from '@/theme'
import { PressableScale } from './PressableScale'

type IconName = React.ComponentProps<typeof Feather>['name']

/** Route name -> label + icon. Add a line here when you add a tab. */
const TABS: Record<string, { label: string; icon: IconName }> = {
  index: { label: 'Home', icon: 'home' },
  items: { label: 'Items', icon: 'list' },
  profile: { label: 'Profile', icon: 'user' },
}

/** Floating pill tab bar. Passed as `tabBar` to the Tabs navigator. */
export function TabBar({ state, navigation }: BottomTabBarProps) {
  const { theme } = useTheme()
  const insets = useSafeAreaInsets()
  return (
    <View pointerEvents="box-none" style={[styles.wrapper, { bottom: insets.bottom + 12 }]}>
      <View style={[styles.bar, { backgroundColor: theme.tabBg, borderColor: theme.surfaceBorder }]}>
        {state.routes.map((route, i) => {
          const meta = TABS[route.name]
          if (!meta) return null
          const focused = state.index === i
          const color = focused ? theme.brand : theme.tabInactive
          return (
            <PressableScale
              key={route.key}
              accessibilityLabel={meta.label}
              accessibilityState={{ selected: focused }}
              style={[styles.item, focused && { backgroundColor: theme.brandSoft }]}
              onPress={() => {
                const e = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true })
                if (!focused && !e.defaultPrevented) navigation.navigate(route.name)
              }}
            >
              <Feather name={meta.icon} size={22} color={color} />
              <Text style={[styles.label, { color }]}>{meta.label}</Text>
            </PressableScale>
          )
        })}
      </View>
    </View>
  )
}

/** Space screens must leave at the bottom so content is not hidden by the bar. */
export const TAB_BAR_SPACE = 110

const styles = StyleSheet.create({
  wrapper: { position: 'absolute', left: 0, right: 0, alignItems: 'center' },
  bar: {
    flexDirection: 'row',
    gap: 4,
    padding: 6,
    borderRadius: Radius.pill,
    borderWidth: 1,
    ...Shadow.raised,
  },
  item: {
    minWidth: 78,
    minHeight: 52,
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    paddingHorizontal: 12,
  },
  label: { fontFamily: Font.semibold, fontSize: 11 },
})
