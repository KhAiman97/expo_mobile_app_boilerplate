import { useRouter } from 'expo-router'
import * as React from 'react'
import { EmptyState, ScreenLayout } from '@/components'

export default function NotFound() {
  const router = useRouter()
  return (
    <ScreenLayout title="Oops">
      <EmptyState icon="compass" title="This screen does not exist" actionLabel="Go home" onAction={() => router.replace('/')} />
    </ScreenLayout>
  )
}
