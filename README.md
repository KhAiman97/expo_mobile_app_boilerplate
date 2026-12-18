# expo_mobile_app_boilerplate

## Get the code

```bash
git clone https://github.com/KhAiman97/expo_mobile_app_boilerplate.git
cd expo_mobile_app_boilerplate
npm install
cp .env.example .env        # Windows PowerShell: Copy-Item .env.example .env
npx expo start
```

Then scan the QR code with **Expo Go** on your phone (same Wi-Fi), or press `a` for an Android emulator.
The app runs without any `.env` values: the demo screens use fake data. Fill in `.env` when you connect Supabase.

A clean Expo (React Native + TypeScript) starter: app shell, tab navigation, design tokens, reusable
components, three demo screens and a Supabase client. Full intern walkthrough: `docs/Intern_Setup_Guide.html`.

## What is inside

| Area | What |
|---|---|
| Framework | Expo SDK 54, React Native 0.81, TypeScript (strict), expo-router (file based routing) |
| Look | Indigo + amber palette, light and dark, Plus Jakarta Sans, one theme file (`src/theme/tokens.ts`) |
| Motion | react-native-reanimated (press feedback, skeletons, sheets, collapsing titles), haptics |
| Data | `@supabase/supabase-js` client wired from `.env` (`src/lib/supabase.ts`), fake demo data in `src/data/fake.ts` |

## Folder map

```
app/                  Screens = files (expo-router)
  _layout.tsx         Fonts + providers + root stack
  (tabs)/             Bottom tabs: index (Home), items (list), profile (settings)
  items/[id].tsx      Detail screen (pushed on top of tabs)
src/
  components/         Reusable UI (import from '@/components')
  theme/              Tokens + ThemeProvider (light/dark)
  lib/                supabase.ts, env.ts, haptics.ts
  providers/          AuthProvider (Supabase session)
  hooks/              useItems (demo data hook)
  data/               fake.ts (demo data only)
assets/               App icon, splash (placeholders: replace)
docs/                 Intern_Setup_Guide.html / .pdf
```

## Components

PressableScale, Button, Card, Input, SearchBar, SegmentedControl, Badge, Avatar, SectionHeader, ListGroup + ListRow
(inset grouped rows, switch rows), StatCard, Skeleton, EmptyState (also for errors), BottomSheet, Toast, TabBar
(floating pill), ScreenLayout (large collapsing title, pull-to-refresh, pinned footer, safe areas).

## Commands

```bash
npm run start       # dev server
npm run typecheck   # tsc --noEmit
npm run lint        # eslint
npx expo-doctor     # dependency health
npx expo export --platform android   # production bundle check
```

## Before a store build

Change the bundle id `com.example.expomobileappboilerplate` (iOS `bundleIdentifier` and Android `package` in `app.json`), the app name, icon and splash before any store build.

## Rules of the house

- No hex colours in components: use `useTheme()` or `Palette`.
- Supabase anon key only. `EXPO_PUBLIC_*` is shipped inside the app, so never put a service-role key or any secret there.
- Writes go through Supabase RPC functions; the database enforces the rules.
- Use Reanimated's `Easing`, never React Native's.
- Bottom sheets instead of dropdowns and `alert()`. Skeletons instead of "Loading...".
