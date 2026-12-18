import { Tabs } from 'expo-router'
import * as React from 'react'
import { TabBar } from '@/components'

/** Add a tab: create app/(tabs)/<name>.tsx, add a <Tabs.Screen>, and a line in components/TabBar.tsx. */
export default function TabsLayout() {
  return (
    <Tabs tabBar={(props) => <TabBar {...props} />} screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="items" />
      <Tabs.Screen name="profile" />
    </Tabs>
  )
}
