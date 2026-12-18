import * as React from 'react'
import { ITEMS, type Item } from '@/data/fake'
import { isSupabaseConfigured, supabase } from '@/lib/supabase'

type State = { items: Item[]; loading: boolean; refreshing: boolean; error: string | null }

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

/**
 * Loads the demo items. It returns fake data after a short delay so you can see
 * the skeleton and pull-to-refresh. When you have a real `items` table, replace
 * the body of `fetchItems` with the Supabase query shown in the comment.
 */
async function fetchItems(): Promise<Item[]> {
  if (isSupabaseConfigured) {
    // const { data, error } = await supabase.from('items').select('*').order('due')
    // if (error) throw error
    // return data as Item[]
    void supabase
  }
  await wait(700)
  return ITEMS
}

export function useItems() {
  const [state, setState] = React.useState<State>({ items: [], loading: true, refreshing: false, error: null })

  const load = React.useCallback(async (refresh = false) => {
    setState((s) => ({ ...s, loading: !refresh && s.items.length === 0, refreshing: refresh, error: null }))
    try {
      const items = await fetchItems()
      setState({ items, loading: false, refreshing: false, error: null })
    } catch (e) {
      setState((s) => ({ ...s, loading: false, refreshing: false, error: e instanceof Error ? e.message : 'Something went wrong' }))
    }
  }, [])

  React.useEffect(() => {
    load()
  }, [load])

  return { ...state, reload: () => load(true), retry: () => load(false) }
}
