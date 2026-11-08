import * as Haptics from "expo-haptics";

export function tap() {
  Haptics.selectionAsync();
}

export function success() {
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
}

export function impact() {
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
}
