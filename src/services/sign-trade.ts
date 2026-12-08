import { Alert } from "react-native";
import canonicalize from "canonicalize";
import { api } from "@/api/client";
import type { OrderDto } from "@/api/types";
import { PRIVY_APP_ID } from "@/constants/env";
import { usePrivy, usePrivyClient } from "@/lib/privy";
import { readStockTokens } from "@/lib/stock-tokens";
import { reviewPages, reviewTrade, validExpiry, toMicros, type TradeIntent } from "@/lib/trade-batch";

function confirmPage(summary: string) {
  return new Promise<boolean>((resolve) => Alert.alert("Confirm this trade on Base", summary, [
    { text: "Cancel", style: "cancel", onPress: () => resolve(false) },
    { text: "Confirm", onPress: () => resolve(true) },
  ], { cancelable: true, onDismiss: () => resolve(false) }));
}

// Several rebalances can reach the signing step at once. Native alerts must be presented one at a time.
let pendingReview = Promise.resolve();
function confirmTrade(summary: string) {
  const review = pendingReview.then(async () => {
    for (const page of reviewPages(summary)) {
      if (!await confirmPage(page)) return false;
    }
    return true;
  });
  pendingReview = review.then(() => undefined, () => undefined);
  return review;
}

type ToSign = NonNullable<OrderDto["toSign"]>;

// Privy's authorization payload for the request: base64 of its canonical JSON, with the headers Privy checks.
export function signingMessage(toSign: ToSign) {
  const headers = { "privy-app-id": PRIVY_APP_ID, "privy-idempotency-key": toSign.idempotencyKey, "privy-request-expiry": toSign.expiry };
  const json = canonicalize({ version: 1, url: toSign.url, method: "POST", headers, body: toSign.body });
  // Hex calldata and ids only, so it's plain ASCII and btoa encodes it as is.
  if (!json || !/^[\x20-\x7e]*$/.test(json)) throw new Error("sign_bad_payload");
  return btoa(json);
}

type Account = { type?: string; wallet_client_type?: string; chain_type?: string; id?: string; address?: string };

// Signs the trade the person just placed, for a wallet without Basquet's key: checks it really is their trade, signs the exact
// Privy request with their own key, and hands the signature back for our server to send with gas sponsored.
export function useSignTrade() {
  const client = usePrivyClient();
  const { user } = usePrivy();
  return async (order: OrderDto, intent?: TradeIntent) => {
    const toSign = order.toSign ? JSON.parse(JSON.stringify(order.toSign)) as NonNullable<OrderDto["toSign"]> : null;
    if (!toSign) return;
    const accounts = (user?.linked_accounts ?? []) as Account[];
    const wallet = accounts.find((a) => a.type === "wallet" && a.wallet_client_type === "privy" && a.chain_type === "ethereum");
    if (!wallet?.id || !wallet.address) throw new Error("sign_no_wallet");
    const url = `https://auth.privy.io/api/v1/wallets/${wallet.id}/rpc`;
    if (toSign.url !== url) throw new Error("sign_wrong_wallet");
    const side = toSign.executionId === order.id + ":buy" ? "buy" : toSign.executionId === order.id + ":sell" ? "sell" : null;
    if (!side || toSign.idempotencyKey !== toSign.executionId || (intent && (intent.kind !== order.kind || intent.basketId !== order.basketId)) ||
        (order.kind !== "rebalance" && side !== (order.kind === "buy" ? "buy" : "sell"))) throw new Error("sign_not_a_trade");
    const tokens = await readStockTokens();
    const summary = reviewTrade(toSign.body, wallet.address, order.fee ? toMicros(order.fee.amount) : null, tokens, side, intent);
    if (!summary) throw new Error("sign_not_a_trade");
    if (!(await confirmTrade(summary))) throw new Error("Trade confirmation cancelled");
    if (!validExpiry(toSign.expiry)) throw new Error("Trade confirmation expired");
    const { signature } = await client.embeddedWallet.signWithUserSigner({ message: signingMessage(toSign) });
    await api(`/orders/${encodeURIComponent(order.id)}/signature`, { method: "POST", body: { executionId: toSign.executionId, signature } });
  };
}
