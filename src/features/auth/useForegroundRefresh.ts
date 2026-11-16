import * as Notifications from "expo-notifications";
import { useEffect } from "react";
import { AppState } from "react-native";
import { queryClient } from "@/api/query-client";

// Coming back to the app refreshes what's on screen, and a push arriving while it's open does too, so the balance and lists never
// wait for a relaunch. Deposits themselves arrive through Privy's webhook (and the Deposit screen checks while it's open).
export function useForegroundRefresh(userId: string | undefined) {
  useEffect(() => {
    if (!userId) return;
    const refresh = () => void queryClient.invalidateQueries();
    const state = AppState.addEventListener("change", (next) => next === "active" && refresh());
    const push = Notifications.addNotificationReceivedListener(() => queryClient.invalidateQueries());
    return () => {
      state.remove();
      push.remove();
    };
  }, [userId]);
}
