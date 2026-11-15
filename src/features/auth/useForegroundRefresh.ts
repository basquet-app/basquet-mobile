import * as Notifications from "expo-notifications";
import { useEffect } from "react";
import { AppState } from "react-native";
import { api } from "@/api/client";
import { queryClient } from "@/api/query-client";

// Coming back to the app (say, from the exchange you just sent USDC from) looks for money that arrived and refreshes what's on screen;
// a push arriving while the app is open refreshes too, so the balance and lists never wait for a relaunch.
export function useForegroundRefresh(userId: string | undefined) {
  useEffect(() => {
    if (!userId) return;
    const refresh = () => {
      api("/me/wallet/refresh", { method: "POST" })
        .catch(() => undefined)
        .finally(() => queryClient.invalidateQueries());
    };
    const state = AppState.addEventListener("change", (next) => next === "active" && refresh());
    const push = Notifications.addNotificationReceivedListener(() => queryClient.invalidateQueries());
    return () => {
      state.remove();
      push.remove();
    };
  }, [userId]);
}
