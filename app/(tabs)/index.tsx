import { useRouter } from 'expo-router'
import * as React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { Avatar, Badge, Button, Card, HeaderIcon, ListGroup, ListRow, ScreenLayout, SectionHeader, Skeleton, StatCard, useToast } from '@/components'
import { formatMoney, PROFILE, STATUS_LABEL } from '@/data/fake'
import { useItems } from '@/hooks/useItems'
import { Font, Type, useTheme } from '@/theme'

export default function HomeScreen() {
  const { theme } = useTheme()
  const router = useRouter()
  const { showToast } = useToast()
  const { items, loading, refreshing, reload } = useItems()

  const open = items.filter((i) => i.status !== 'done').length
  const total = items.reduce((sum, i) => sum + i.amount, 0)

  return (
    <ScreenLayout
      tabs
      title={`Hello, ${PROFILE.name.split(' ')[0]}`}
      subtitle="Here is what is happening today"
      refreshing={refreshing}
      onRefresh={reload}
      headerRight={<HeaderIcon name="bell" label="Notifications" onPress={() => showToast('No new notifications', 'info')} />}
    >
      <Card style={[styles.hero, { backgroundColor: theme.brand, borderColor: theme.brand }]}>
        <View style={styles.heroRow}>
          <Avatar name={PROFILE.name} size={48} />
          <View style={{ flex: 1 }}>
            <Text style={[styles.heroTitle, { color: theme.onBrand }]}>{PROFILE.name}</Text>
            <Text style={[styles.heroSub, { color: theme.onBrand }]}>{PROFILE.role}</Text>
          </View>
          <Badge label="Demo" tone="accent" />
        </View>
        <Button variant="accent" size="md" leftIcon="plus" onPress={() => showToast('New item (demo)', 'success')}>
          New item
        </Button>
      </Card>

      <View style={styles.statRow}>
        {loading ? (
          <>
            <Skeleton height={128} radius={16} style={{ flex: 1 }} />
            <Skeleton height={128} radius={16} style={{ flex: 1 }} />
          </>
        ) : (
          <>
            <StatCard label="Open items" value={String(open)} icon="inbox" delta="+2 this week" />
            <StatCard label="Total value" value={formatMoney(total)} icon="trending-up" />
          </>
        )}
      </View>

      <View>
        <SectionHeader title="Recent items" actionLabel="See all" onAction={() => router.push('/items')} />
        {loading ? (
          <Skeleton height={190} radius={16} />
        ) : (
          <ListGroup>
            {items.slice(0, 3).map((item, i, arr) => (
              <ListRow
                key={item.id}
                title={item.title}
                subtitle={item.owner}
                trailing={<Badge label={STATUS_LABEL[item.status]} tone={item.status === 'done' ? 'success' : item.status === 'open' ? 'info' : 'brand'} />}
                onPress={() => router.push({ pathname: '/items/[id]', params: { id: item.id } })}
                last={i === arr.length - 1}
              />
            ))}
          </ListGroup>
        )}
      </View>
      <Text style={[Type.caption, { color: theme.textMuted, fontFamily: Font.medium }]}>
        All data on this screen is fake. See src/data/fake.ts.
      </Text>
    </ScreenLayout>
  )
}

const styles = StyleSheet.create({
  hero: { gap: 16 },
  heroRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  heroTitle: { fontFamily: Font.bold, fontSize: 17 },
  heroSub: { fontFamily: Font.medium, fontSize: 13, opacity: 0.85 },
  statRow: { flexDirection: 'row', gap: 12 },
})
