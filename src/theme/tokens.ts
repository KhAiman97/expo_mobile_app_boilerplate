/**
 * Design tokens. This is the ONE place colours, spacing, radii and type live.
 * Components never hard-code a hex value: they read `theme` from useTheme()
 * (mode-aware) or import `Palette` for static StyleSheets.
 *
 * To rebrand the app, change the `brand*` values below. Nothing else.
 */
export const Palette = {
  // Brand: indigo primary + amber accent (swap these to rebrand)
  brand: '#4F46E5',
  brandHover: '#4338CA',
  brandSoft: 'rgba(79,70,229,0.12)',
  brandSoftDark: 'rgba(165,160,255,0.2)',
  brandBrightDark: '#A5A0FF',
  onBrand: '#FFFFFF',
  accent: '#F5A524',
  accentSoft: 'rgba(245,165,36,0.16)',
  accentSoftDark: 'rgba(245,165,36,0.22)',
  onAccent: '#3A2500',

  // Neutrals (light): slate greys
  background: '#F7F8FA',
  card: '#FFFFFF',
  ink: '#10172A',
  slate: '#4A5568',
  muted: '#667085',
  border: '#E3E7EE',

  // Neutrals (dark): slate greys
  backgroundDark: '#0E1320',
  cardDark: '#181F2E',
  inkDark: '#F0F3F8',
  slateDark: '#C3CBD9',
  mutedDark: '#8B96AA',
  borderDark: '#2F384B',

  // Semantic
  success: '#0F9D6B',
  successDark: '#34D399',
  successBg: '#DDF5EB',
  successBgDark: '#0F2E25',
  warning: '#C2570C',
  warningDark: '#FDA25A',
  warningBg: '#FFF1E5',
  warningBgDark: '#33200F',
  danger: '#D6246E',
  dangerDark: '#FB7BA9',
  dangerBg: '#FCE4EF',
  dangerBgDark: '#38141F',
  info: '#0A7BC4',
  infoDark: '#5CB8F0',
  infoBg: '#E3F2FC',
  infoBgDark: '#112A3D',

  white: '#FFFFFF',
  black: '#000000',
} as const

export const lightTheme = {
  mode: 'light' as 'light' | 'dark',
  brand: Palette.brand,
  brandHover: Palette.brandHover,
  brandSoft: Palette.brandSoft,
  onBrand: Palette.onBrand,
  onPrimary: Palette.white,
  accent: Palette.accent,
  accentSoft: Palette.accentSoft,
  onAccent: Palette.onAccent,
  background: Palette.background,
  surface: Palette.card,
  surfaceBorder: Palette.border,
  textPrimary: Palette.ink,
  textSecondary: Palette.slate,
  textMuted: Palette.muted,
  success: Palette.success,
  successBg: Palette.successBg,
  warning: Palette.warning,
  warningBg: Palette.warningBg,
  danger: Palette.danger,
  dangerBg: Palette.dangerBg,
  info: Palette.info,
  infoBg: Palette.infoBg,
  tabBg: Palette.card,
  tabInactive: '#6B7589',
  shadow: Palette.black,
  overlay: 'rgba(14,19,32,0.5)',
  skeleton: '#E8EBF1',
}

export type AppTheme = { [K in keyof typeof lightTheme]: K extends 'mode' ? 'light' | 'dark' : string }

export const darkTheme: AppTheme = {
  mode: 'dark',
  brand: Palette.brand,
  brandHover: Palette.brandHover,
  brandSoft: Palette.brandSoftDark,
  onBrand: Palette.onBrand,
  onPrimary: Palette.white,
  accent: Palette.accent,
  accentSoft: Palette.accentSoftDark,
  onAccent: Palette.onAccent,
  background: Palette.backgroundDark,
  surface: Palette.cardDark,
  surfaceBorder: Palette.borderDark,
  textPrimary: Palette.inkDark,
  textSecondary: Palette.slateDark,
  textMuted: Palette.mutedDark,
  success: Palette.successDark,
  successBg: Palette.successBgDark,
  warning: Palette.warningDark,
  warningBg: Palette.warningBgDark,
  danger: Palette.dangerDark,
  dangerBg: Palette.dangerBgDark,
  info: Palette.infoDark,
  infoBg: Palette.infoBgDark,
  tabBg: Palette.cardDark,
  tabInactive: Palette.mutedDark,
  shadow: Palette.black,
  overlay: 'rgba(0,0,0,0.65)',
  skeleton: '#232C3F',
}

/** Font family names loaded in app/_layout.tsx (Plus Jakarta Sans). */
export const Font = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  semibold: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
  extrabold: 'PlusJakartaSans_800ExtraBold',
} as const

/** 4pt spacing scale. */
export const Space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const

export const Radius = { sm: 8, md: 12, lg: 16, xl: 24, pill: 999 } as const

/** Text styles. Use `tabular` for money and counts so digits line up. */
export const Type = {
  largeTitle: { fontFamily: Font.extrabold, fontSize: 30, letterSpacing: -0.6 },
  title: { fontFamily: Font.bold, fontSize: 20, letterSpacing: -0.3 },
  heading: { fontFamily: Font.semibold, fontSize: 16 },
  body: { fontFamily: Font.regular, fontSize: 15, lineHeight: 22 },
  label: { fontFamily: Font.semibold, fontSize: 13 },
  caption: { fontFamily: Font.medium, fontSize: 12 },
  tabular: { fontVariant: ['tabular-nums'] as ['tabular-nums'] },
} as const

export const Shadow = {
  card: {
    shadowColor: Palette.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 2,
  },
  raised: {
    shadowColor: Palette.black,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
} as const

/** Minimum touch target (points). */
export const HIT = 44
