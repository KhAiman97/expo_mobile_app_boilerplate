import * as React from 'react'
import { Text, View } from 'react-native'
import { Avatar, BottomSheet, Button, Input, ListGroup, ListRow, ScreenLayout, SegmentedControl, useToast } from '@/components'
import { PROFILE } from '@/data/fake'
import { isSupabaseConfigured } from '@/lib/supabase'
import { useAuth } from '@/providers/AuthProvider'
import { Font, Type, useTheme } from '@/theme'

export default function ProfileScreen() {
  const { theme, preference, setPreference } = useTheme()
  const { session, signIn, signOut } = useAuth()
  const { showToast } = useToast()
  const [push, setPush] = React.useState(true)
  const [signInOpen, setSignInOpen] = React.useState(false)
  const [email, setEmail] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [busy, setBusy] = React.useState(false)

  const submit = async () => {
    setBusy(true)
    const error = await signIn(email.trim(), password)
    setBusy(false)
    if (error) return showToast(error, 'error')
    setSignInOpen(false)
    showToast('Signed in', 'success')
  }

  return (
    <ScreenLayout tabs title="Profile">
      <View style={{ alignItems: 'center', gap: 8, paddingVertical: 8 }}>
        <Avatar name={PROFILE.name} size={84} />
        <Text style={[Type.title, { color: theme.textPrimary }]}>{session?.user.email ?? PROFILE.name}</Text>
        <Text style={[Type.caption, { color: theme.textSecondary }]}>{PROFILE.role}</Text>
      </View>

      <ListGroup header="Appearance">
        <View style={{ padding: 12 }}>
          <SegmentedControl
            value={preference}
            onChange={setPreference}
            options={[
              { value: 'system', label: 'System' },
              { value: 'light', label: 'Light' },
              { value: 'dark', label: 'Dark' },
            ]}
          />
        </View>
      </ListGroup>

      <ListGroup header="Settings">
        <ListRow icon="bell" title="Push notifications" switchValue={push} onSwitchChange={setPush} />
        <ListRow icon="globe" title="Language" trailing={<Text style={{ fontFamily: Font.medium, color: theme.textSecondary }}>English</Text>} onPress={() => showToast('Language picker goes here', 'info')} />
        <ListRow icon="database" title="Supabase" subtitle={isSupabaseConfigured ? 'Connected from .env' : 'Not configured: add keys to .env'} last />
      </ListGroup>

      <ListGroup>
        {session ? (
          <ListRow icon="log-out" title="Sign out" destructive onPress={signOut} last />
        ) : (
          <ListRow icon="log-in" title="Sign in" onPress={() => setSignInOpen(true)} last />
        )}
      </ListGroup>

      <BottomSheet visible={signInOpen} onClose={() => setSignInOpen(false)} title="Sign in">
        <View style={{ gap: 12 }}>
          <Input label="Email" leftIcon="mail" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" placeholder="you@example.com" />
          <Input label="Password" leftIcon="lock" value={password} onChangeText={setPassword} secureTextEntry placeholder="Your password" />
          <Button fullWidth size="lg" loading={busy} onPress={submit}>
            Sign in
          </Button>
        </View>
      </BottomSheet>
    </ScreenLayout>
  )
}
