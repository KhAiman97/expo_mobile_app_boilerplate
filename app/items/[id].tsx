import { useLocalSearchParams, useRouter } from 'expo-router'
import * as React from 'react'
import { Text, View } from 'react-native'
import { Badge, BottomSheet, Button, Card, EmptyState, ListGroup, ListRow, ScreenLayout, useToast } from '@/components'
import { formatMoney, ITEMS, STATUS_LABEL } from '@/data/fake'
import { Type, useTheme } from '@/theme'

export default function ItemDetail() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const { theme } = useTheme()
  const router = useRouter()
  const { showToast } = useToast()
  const [confirm, setConfirm] = React.useState(false)
  const item = ITEMS.find((i) => i.id === id)

  if (!item) {
    return (
      <ScreenLayout back title="Not found">
        <EmptyState icon="search" title="Item not found" actionLabel="Go back" onAction={() => router.back()} />
      </ScreenLayout>
    )
  }

  return (
    <ScreenLayout
      back
      title={item.title}
      footer={
        <Button fullWidth size="lg" leftIcon="check" onPress={() => showToast('Marked as done (demo)', 'success')}>
          Mark as done
        </Button>
      }
    >
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Badge label={STATUS_LABEL[item.status]} tone={item.status === 'done' ? 'success' : 'brand'} />
      </View>
      <Card>
        <Text style={[Type.body, { color: theme.textSecondary }]}>{item.description}</Text>
      </Card>
      <ListGroup header="Details">
        <ListRow icon="user" title="Owner" trailing={<Text style={[Type.label, { color: theme.textSecondary }]}>{item.owner}</Text>} />
        <ListRow icon="calendar" title="Due" trailing={<Text style={[Type.label, Type.tabular, { color: theme.textSecondary }]}>{item.due}</Text>} />
        <ListRow icon="dollar-sign" title="Amount" trailing={<Text style={[Type.label, Type.tabular, { color: theme.textSecondary }]}>{formatMoney(item.amount)}</Text>} last />
      </ListGroup>
      <ListGroup>
        <ListRow icon="trash-2" title="Delete item" destructive onPress={() => setConfirm(true)} last />
      </ListGroup>

      <BottomSheet visible={confirm} onClose={() => setConfirm(false)} title="Delete this item?">
        <Text style={[Type.body, { color: theme.textSecondary, marginBottom: 16 }]}>
          This is a demo, so nothing is really deleted. A bottom sheet replaces alert() for confirmations.
        </Text>
        <View style={{ gap: 10 }}>
          <Button
            variant="destructive"
            fullWidth
            onPress={() => {
              setConfirm(false)
              showToast('Deleted (demo)', 'success')
              router.back()
            }}
          >
            Delete
          </Button>
          <Button variant="outline" fullWidth onPress={() => setConfirm(false)}>
            Cancel
          </Button>
        </View>
      </BottomSheet>
    </ScreenLayout>
  )
}
