import { Feather } from '@expo/vector-icons'
import * as React from 'react'
import { StyleSheet, Switch, Text, View } from 'react-native'
import { Font, Radius, Shadow, useTheme } from '@/theme'
import { PressableScale } from './PressableScale'

type IconName = React.ComponentProps<typeof Feather>['name']

type RowProps = {
  title: string
  subtitle?: string
  icon?: IconName
  /** Text or element shown on the right (a Badge, a price...). */
  trailing?: React.ReactNode
  onPress?: () => void
  /** Renders a switch instead of a chevron. */
  switchValue?: boolean
  onSwitchChange?: (v: boolean) => void
  destructive?: boolean
  last?: boolean
}

/** One row of an inset grouped list. Put rows inside <ListGroup>. */
export function ListRow({
  title,
  subtitle,
  icon,
  trailing,
  onPress,
  switchValue,
  onSwitchChange,
  destructive,
  last,
}: RowProps) {
  const { theme } = useTheme()
  const color = destructive ? theme.danger : theme.textPrimary
  const content = (
    <View style={[styles.row, !last && { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: theme.surfaceBorder }]}>
      {icon ? (
        <View style={[styles.iconBox, { backgroundColor: destructive ? theme.dangerBg : theme.brandSoft }]}>
          <Feather name={icon} size={18} color={destructive ? theme.danger : theme.brand} />
        </View>
      ) : null}
      <View style={styles.body}>
        <Text numberOfLines={1} style={[styles.title, { color }]}>
          {title}
        </Text>
        {subtitle ? (
          <Text numberOfLines={2} style={[styles.subtitle, { color: theme.textSecondary }]}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {trailing}
      {switchValue !== undefined ? (
        <Switch
          value={switchValue}
          onValueChange={onSwitchChange}
          trackColor={{ true: theme.brand, false: theme.surfaceBorder }}
          thumbColor={theme.onPrimary}
        />
      ) : onPress ? (
        <Feather name="chevron-right" size={18} color={theme.textMuted} />
      ) : null}
    </View>
  )
  if (!onPress) return content
  return (
    <PressableScale onPress={onPress} pressedScale={0.99}>
      {content}
    </PressableScale>
  )
}

export function ListGroup({ children, header }: { children: React.ReactNode; header?: string }) {
  const { theme } = useTheme()
  return (
    <View style={styles.group}>
      {header ? <Text style={[styles.header, { color: theme.textMuted }]}>{header.toUpperCase()}</Text> : null}
      <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.surfaceBorder }]}>
        {children}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  group: { gap: 8 },
  header: { fontFamily: Font.semibold, fontSize: 12, letterSpacing: 0.6, marginLeft: 6 },
  card: { borderRadius: Radius.lg, borderWidth: 1, overflow: 'hidden', ...Shadow.card },
  row: { minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 10 },
  iconBox: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  body: { flex: 1 },
  title: { fontFamily: Font.semibold, fontSize: 15 },
  subtitle: { fontFamily: Font.regular, fontSize: 13, marginTop: 1 },
})
