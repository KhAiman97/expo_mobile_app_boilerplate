import { Feather } from '@expo/vector-icons'
import * as React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { Font, useTheme } from '@/theme'
import { Button } from './Button'

type IconName = React.ComponentProps<typeof Feather>['name']

type Props = {
  icon?: IconName
  title: string
  message?: string
  actionLabel?: string
  onAction?: () => void
}

/** Use for empty lists and for errors (pass icon="alert-circle" + a retry action). */
export function EmptyState({ icon = 'inbox', title, message, actionLabel, onAction }: Props) {
  const { theme } = useTheme()
  return (
    <View style={styles.wrap}>
      <View style={[styles.circle, { backgroundColor: theme.brandSoft }]}>
        <Feather name={icon} size={28} color={theme.brand} />
      </View>
      <Text style={[styles.title, { color: theme.textPrimary }]}>{title}</Text>
      {message ? <Text style={[styles.message, { color: theme.textSecondary }]}>{message}</Text> : null}
      {actionLabel && onAction ? (
        <View style={{ marginTop: 8 }}>
          <Button variant="secondary" onPress={onAction}>
            {actionLabel}
          </Button>
        </View>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', paddingVertical: 48, paddingHorizontal: 24, gap: 8 },
  circle: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
  title: { fontFamily: Font.bold, fontSize: 17, textAlign: 'center' },
  message: { fontFamily: Font.regular, fontSize: 14, textAlign: 'center', lineHeight: 20 },
})
