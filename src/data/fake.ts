/** Fake demo data. Replace with real queries (see src/hooks/useItems.ts). */
export type ItemStatus = 'open' | 'in_progress' | 'done'

export type Item = {
  id: string
  title: string
  description: string
  status: ItemStatus
  owner: string
  /** Amount in RM, shown with tabular numbers. */
  amount: number
  due: string
}

export const ITEMS: Item[] = [
  { id: '1', title: 'Design the onboarding flow', description: 'Sketch three screens and agree the copy with the team before building.', status: 'in_progress', owner: 'Aisyah Rahman', amount: 1250, due: '2026-12-22' },
  { id: '2', title: 'Set up Supabase project', description: 'Create the project, copy the URL and anon key into .env, and test one read.', status: 'open', owner: 'Daniel Lim', amount: 0, due: '2026-12-20' },
  { id: '3', title: 'Write the login screen', description: 'Email and password sign-in using the shared Input and Button components.', status: 'open', owner: 'Priya Nair', amount: 480, due: '2026-12-24' },
  { id: '4', title: 'Add pull-to-refresh to lists', description: 'Wire onRefresh on ScreenLayout to the data hook.', status: 'done', owner: 'Haziq Omar', amount: 320, due: '2026-12-15' },
  { id: '5', title: 'Dark mode review', description: 'Check every screen in dark mode and fix low contrast text.', status: 'in_progress', owner: 'Mei Ling Tan', amount: 900, due: '2026-12-28' },
  { id: '6', title: 'Prepare the demo build', description: 'Run lint, typecheck and export before the demo on Friday.', status: 'done', owner: 'Aisyah Rahman', amount: 150, due: '2026-12-12' },
  { id: '7', title: 'Collect feedback from the interns', description: 'Short form, five questions, results in a shared sheet.', status: 'open', owner: 'Daniel Lim', amount: 75, due: '2026-12-30' },
]

export const STATUS_LABEL: Record<ItemStatus, string> = {
  open: 'Open',
  in_progress: 'In progress',
  done: 'Done',
}

export const PROFILE = {
  name: 'Aisyah Rahman',
  email: 'aisyah@example.com',
  role: 'Intern',
}

export const formatMoney = (n: number) => `RM ${n.toLocaleString('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
