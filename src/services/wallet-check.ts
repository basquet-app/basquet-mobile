import { useCallback } from "react";
import { useFocusEffect } from "expo-router";
import { api } from "@/api/client";
import { queryClient } from "@/api/query-client";

// While the Deposit screen is open, someone is expecting money: look for USDC that reached the wallet now and every 30 seconds.
// Everywhere else deposits arrive through Privy's webhook, so the app no longer checks on every open.
const EVERY_MS = 30_000;

export function useWalletCheckWhileOpen() {
  useFocusEffect(
    useCallback(() => {
      const check = () =>
        api<{ credited: string }>("/me/wallet/refresh", { method: "POST" })
          .then(({ credited }) => (Number(credited) > 0 ? queryClient.invalidateQueries() : undefined))
          .catch(() => undefined);
      void check();
      const timer = setInterval(check, EVERY_MS);
      return () => clearInterval(timer);
    }, []),
  );
}
