import * as Haptics from "expo-haptics";

export function tap() {
  Haptics.selectionAsync();
}

export function success() {
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
}

// A firm tap when a swipe commits to moving money.
export function confirm() {
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
}

export function impact() {
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
}
