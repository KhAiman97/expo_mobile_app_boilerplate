# expo_mobile_app_boilerplate

Clean Expo SDK 54 + TypeScript starter (expo-router). Read README.md for the folder map.

## Rules
- Theme: all colours/spacing/type come from `src/theme/tokens.ts`. No hex in components.
- Reuse `src/components` before writing new UI. Import from `@/components`.
- Supabase is the database. Client in `src/lib/supabase.ts`, anon key only, config via `.env` (see `.env.example`).
- Writes via RPC functions; schema changes are proposed, not applied from this repo.
- Use Reanimated's `Easing`. Tap targets >= 44pt. Safe areas on every screen (use `ScreenLayout`).
- Done checks: `npm run typecheck`, `npm run lint`, `npx expo-doctor`, `npx expo export --platform android`.
- Never commit `.env`. Never run eas build/update/submit or push without Aiman's yes.
