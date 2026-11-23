import canonicalize from "canonicalize";
import { api } from "@/api/client";
import type { OrderDto } from "@/api/types";
import { PRIVY_APP_ID } from "@/constants/env";
import { usePrivy, usePrivyClient } from "@/lib/privy";
import { isTradeBatch, toMicros } from "@/lib/trade-batch";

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
// Privy request with their own key (no prompt), and hands the signature back for our server to send with gas sponsored.
export function useSignTrade() {
  const client = usePrivyClient();
  const { user } = usePrivy();
  return async (order: OrderDto) => {
    const toSign = order.toSign;
    if (!toSign) return;
    const accounts = (user?.linked_accounts ?? []) as Account[];
    const wallet = accounts.find((a) => a.type === "wallet" && a.wallet_client_type === "privy" && a.chain_type === "ethereum");
    if (!wallet?.id || !wallet.address) throw new Error("sign_no_wallet");
    const url = `https://auth.privy.io/api/v1/wallets/${wallet.id}/rpc`;
    if (toSign.url !== url) throw new Error("sign_wrong_wallet");
    if (!isTradeBatch(toSign.body, wallet.address, order.fee ? toMicros(order.fee.amount) : null)) throw new Error("sign_not_a_trade");
    const { signature } = await client.embeddedWallet.signWithUserSigner({ message: signingMessage(toSign) });
    await api(`/orders/${encodeURIComponent(order.id)}/signature`, { method: "POST", body: { executionId: toSign.executionId, signature } });
  };
}
