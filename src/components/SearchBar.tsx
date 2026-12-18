import { Feather } from '@expo/vector-icons'
import * as React from 'react'
import { Pressable, StyleSheet, TextInput, View } from 'react-native'
import { Font, Radius, useTheme } from '@/theme'

type Props = { value: string; onChangeText: (t: string) => void; placeholder?: string }

export function SearchBar({ value, onChangeText, placeholder = 'Search' }: Props) {
  const { theme } = useTheme()
  return (
    <View style={[styles.bar, { backgroundColor: theme.surface, borderColor: theme.surfaceBorder }]}>
      <Feather name="search" size={18} color={theme.textMuted} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.textMuted}
        returnKeyType="search"
        autoCorrect={false}
        style={[styles.input, { color: theme.textPrimary }]}
      />
      {value ? (
        <Pressable onPress={() => onChangeText('')} hitSlop={12} accessibilityLabel="Clear search">
          <Feather name="x-circle" size={18} color={theme.textMuted} />
        </Pressable>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create({
  bar: {
    height: 46,
    borderRadius: Radius.pill,
    borderWidth: 1,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  input: { flex: 1, fontFamily: Font.medium, fontSize: 15, height: 46 },
})
