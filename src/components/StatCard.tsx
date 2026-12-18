import { Feather } from '@expo/vector-icons'
import * as React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { Font, Type, useTheme } from '@/theme'
import { Card } from './Card'

type IconName = React.ComponentProps<typeof Feather>['name']

type Props = { label: string; value: string; icon: IconName; delta?: string }

/** Dashboard tile: tabular numbers so values line up. */
export function StatCard({ label, value, icon, delta }: Props) {
  const { theme } = useTheme()
  return (
    <Card style={styles.card}>
      <View style={[styles.icon, { backgroundColor: theme.accentSoft }]}>
        <Feather name={icon} size={18} color={theme.warning} />
      </View>
      <Text style={[styles.value, Type.tabular, { color: theme.textPrimary }]}>{value}</Text>
      <Text style={[styles.label, { color: theme.textSecondary }]}>{label}</Text>
      {delta ? <Text style={[styles.delta, { color: theme.success }]}>{delta}</Text> : null}
    </Card>
  )
}

const styles = StyleSheet.create({
  card: { flex: 1, gap: 4 },
  icon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  value: { fontFamily: Font.extrabold, fontSize: 24, letterSpacing: -0.5 },
  label: { fontFamily: Font.medium, fontSize: 13 },
  delta: { fontFamily: Font.semibold, fontSize: 12 },
})
