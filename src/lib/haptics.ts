import * as Haptics from 'expo-haptics'

/** Tiny wrappers so components do not import expo-haptics directly. */
export const tap = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {})
export const success = () =>
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {})
export const warn = () =>
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning).catch(() => {})
