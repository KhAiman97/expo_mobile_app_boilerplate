import { useRouter } from 'expo-router'
import * as React from 'react'
import { Text, View } from 'react-native'
import { Badge, Card, EmptyState, ScreenLayout, SearchBar, SegmentedControl, Skeleton } from '@/components'
import { formatMoney, STATUS_LABEL, type ItemStatus } from '@/data/fake'
import { useItems } from '@/hooks/useItems'
import { Font, Type, useTheme } from '@/theme'

type Filter = 'all' | ItemStatus

export default function ItemsScreen() {
  const { theme } = useTheme()
  const router = useRouter()
  const { items, loading, refreshing, error, reload, retry } = useItems()
  const [query, setQuery] = React.useState('')
  const [filter, setFilter] = React.useState<Filter>('all')

  const visible = items.filter(
    (i) => (filter === 'all' || i.status === filter) && i.title.toLowerCase().includes(query.trim().toLowerCase()),
  )

  return (
    <ScreenLayout tabs title="Items" subtitle={`${items.length} in total`} refreshing={refreshing} onRefresh={reload}>
      <SearchBar value={query} onChangeText={setQuery} placeholder="Search items" />
      <SegmentedControl
        value={filter}
        onChange={setFilter}
        options={[
          { value: 'all', label: 'All' },
          { value: 'open', label: 'Open' },
          { value: 'in_progress', label: 'Active' },
          { value: 'done', label: 'Done' },
        ]}
      />

      {loading ? (
        <View style={{ gap: 12 }}>
          {[0, 1, 2, 3].map((k) => (
            <Skeleton key={k} height={92} radius={16} />
          ))}
        </View>
      ) : error ? (
        <EmptyState icon="alert-circle" title="Could not load items" message={error} actionLabel="Try again" onAction={retry} />
      ) : visible.length === 0 ? (
        <EmptyState title="No items found" message="Try a different search or filter." />
      ) : (
        visible.map((item) => (
          <Card key={item.id} onPress={() => router.push({ pathname: '/items/[id]', params: { id: item.id } })} style={{ gap: 8 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <Badge label={STATUS_LABEL[item.status]} tone={item.status === 'done' ? 'success' : item.status === 'open' ? 'info' : 'brand'} />
              <Text style={[Type.tabular, { fontFamily: Font.bold, fontSize: 14, color: theme.textPrimary }]}>{formatMoney(item.amount)}</Text>
            </View>
            <Text numberOfLines={2} style={[Type.heading, { color: theme.textPrimary }]}>
              {item.title}
            </Text>
            <Text style={[Type.caption, { color: theme.textSecondary }]}>
              {item.owner} · due {item.due}
            </Text>
          </Card>
        ))
      )}
    </ScreenLayout>
  )
}
