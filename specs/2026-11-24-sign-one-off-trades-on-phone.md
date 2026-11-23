# One-off trades signed on the phone, no "Allow trading" until it's needed

## Goal
A new person can buy, sell or rebalance without first approving "Allow Basquet to trade for you". Their own wallet signs each trade on the phone. The approval screen appears only when they set up a recurring buy or send a gift, because those run while the app is closed. Claiming a gift never asks: it's bought from the sender's wallet (`gift-funding.ts` `payer`), and the claimer only needs a wallet to receive it.

**The whole plan depends on one thing:** every stock in a basket, plus the creator fee, must go in as one transaction with one signature. That's what the server sends today (`build()` returns every leg as one `wallet_sendCalls` batch). The spike proves the phone can send the same single batch. If it can't, and each stock needs its own signature, we don't build this.

## Context
- Today every trade is sent by the server. `aerodrome-executor.ts` `execute()` refuses with "Trading isn't enabled on this wallet yet" unless `wallet.delegated`. `privy-sender.ts` `sendCalls` then signs with Basquet's key through Privy (`sponsor: true`, Builder Code via `experimental_data_suffix`, `idempotency_key`).
- Flow: `POST /orders` → `placeOrder` holds the cash and enqueues → worker `executeOrder` → `executor.execute` → `sendOnce` (`send-once.ts`). That builds the calls, stores them in `chain_executions`, submits, then polls `sender.transaction(id)` and reads the receipt's transfers to book fills.
- App gates (all through `useTradingOff()` in `src/services/trading-on.ts`):
  - `src/app/buy/[id].tsx:38` and `src/app/gift.tsx:31` render `TurnOnTrading` in place of the screen.
  - `useTradeGuard` (`claim/[code].tsx`, `ask/PlanCard.tsx`, `rebalance/HolderRebalance.tsx`, `portfolio/useRebalance.ts`) pushes `/trading`.
- Privy Expo SDK 0.78.2 already sends sponsored transactions signed by the person's own signer. It calls `rpc(..., signWithUserSigner, { method: "eth_sendTransaction", sponsor: true, ... })`, but only for wallets where `isUnifiedWallet` is true (wallets that run in Privy's secure enclave).
- Withdrawals also need the key (`request-withdrawal.ts:57`).

## Scope
- In:
  - One-off buy, sell, sell one stock and rebalance placed from the app (Buy screen, Sell, Rebalance, Ask plan cards) by someone who hasn't allowed trading.
  - The approval stays on the recurring-buy toggle and Send gift.
  - Claiming a gift shows no approval. Done 2026-11-24, separately from the rest, in the app (`useTradeGuard({ needsKey: false })`) and on the web (`ClaimGift.tsx`).
- Out:
  - People who already allowed trading. They keep server signing unchanged, so nothing moves for existing users.
  - The web app. It keeps its gate for now, as a follow-up.
  - Recurring buys and gifts. They still need the key.

## Approach
1. **Spike: passed 2026-11-24** (see Result). The phone signs the request and the server sends it. Sponsorship stays server-only, because Privy refuses client-sent sponsored requests on our app ("App secret is required"). The phone never sends anything itself.
2. **Backend: a "waiting for the phone" step in `sendOnce`.** When `wallet.delegated` is false and the order kind is phone-signable, `sendOnce` builds and stores the calls as today, sets `chain_executions.status = "awaiting_signature"` and throws `SwapPending`.
3. **Backend: `GET /orders/:id/to-sign`** (auth, own order only). It returns the exact request the phone must sign: `{ executionId, url, body, expiry }`.
   - `url` is the wallet's RPC address as the phone's SDK names it, `https://auth.privy.io/api/v1/wallets/<id>/rpc`.
   - `body` is `{ method: "wallet_sendCalls", caip2, params: { calls }, sponsor: true, experimental_data_suffix }`, built from the stored calls.
   - `expiry` is a time 10 minutes ahead, saved on the row.
4. **Backend: `POST /orders/:id/signature`** with `{ executionId, signature }`. The server sends its own stored body to that URL with the app secret, the person's signature and the saved expiry, and stores the returned Privy transaction id. From there, the existing polling, receipt reading, fill checks and ledger posting run unchanged.
   - The phone only supplies a signature. It can't change what's sent: a signature over anything else is rejected by Privy.
   - This lives in `privy-sender.ts` as `sendSignedCalls(walletId, body, expiry, signature)`, next to `sendCalls`.
5. **Backend: expiry.** If no signature arrives by the expiry (under the 15-minute swap deadline), the order fails with "You didn't confirm in time" and the hold is released through the existing `postRelease` path. A rebalance sells and then buys as two executions (`:sell`, `:buy`), so it needs a signature for each.
6. **App: `src/services/sign-trade.ts`** (new). It fetches `/to-sign`, builds the payload the way the SDK does, signs it with `client.embeddedWallet.signWithUserSigner` and posts the signature. That payload is base64 of RFC 8785 canonical JSON `{ version: 1, url, method: "POST", headers: { "privy-app-id", "privy-request-expiry" }, body }`.
   - It's called while `usePlaceOrder` polls the order, for each execution that appears in `toSign`, so a rebalance's `:buy` is signed once `:sell` settles.
   - No sheet or prompt appears; the spike showed signing is silent.
   - If the app closes before signing, the order expires and the cash goes back. The phone never signs an order it didn't just place.
7. **App: gates.**
   - Remove the gate from `buy/[id].tsx` for one-off buys.
   - Make `useTradeGuard` take a reason: `"recurring" | "gift"` push `/trading`; one-off trades pass.
   - `gift.tsx` keeps it. Claiming already passes `needsKey: false`.
   - The recurring toggle on the Buy screen opens `/trading` when switched on without approval.
8. **Same behaviour as before.** No new screen, no confirm sheet, no extra prompt. The button stays "Buy", and the order shows and fills just as it does today.

## Data and API changes
- `chain_executions.status` gains `awaiting_signature` (text column, so there's no enum migration; verify) and an `expires_at` column (migration).
- New routes: `GET /orders/:id/to-sign` and `POST /orders/:id/signature`.
- Env: `BASE_BUILDER_CODE` on the API service too (today it's only on the worker). No Privy Dashboard changes. Sponsorship stays "app secret required", and the server still holds the secret.

## Edge cases and failure modes
- **App closed or killed before signing:** the order waits, then expires and releases the hold. A push says "Your buy wasn't confirmed".
- **Double tap or retried POST:** `/signature` sends only while the row has no Privy transaction id, inside the existing `chain_executions` row lock. A repeat returns the stored one.
- **Wrong or forged signature:** Privy rejects it and nothing is sent. The order stays waiting until it expires.
- **Price moved between build and sign:** `minOut` and the deadline already protect it; the chain reverts and the order fails as today.
- **Person allows trading while an order is waiting:** the order stays on the phone path. Only new orders switch to server signing.
- **Wallet not a secure-enclave wallet** (`isUnifiedWallet` false): fall back to showing Allow trading for that person.

## Invariants
- Server signing is only ever used for wallets that approved it, unchanged.
- An order books fills only from an on-chain receipt for this person's wallet with the expected transfers, as today.
- Every held dollar is either filled or released. Expiry is the new path to release.

## Acceptance criteria
- [ ] A new account deposits and buys a basket with no Allow trading screen, and the order fills on Base mainnet.
- [ ] The same account can sell and rebalance with no screen.
- [ ] Turning on a recurring buy or sending a gift shows Allow trading first.
- [x] Claiming a gift never shows Allow trading.
- [ ] Closing the app before confirming fails the order after 10 minutes and returns the cash.
- [ ] An already-approved account trades exactly as before (server path).
- [ ] Builder Code is present on phone-signed trades (`trade-check`).

## Test plan
- **Unit:** `sendOnce` awaiting branch, `/calls` and `/signed` auth and ownership, the transaction match check, expiry release.
- **Simulator** with `EXECUTOR=simulated`: gates per action.
- **Mainnet:** one $1 buy, sell and rebalance from a fresh test account, with go-ahead.

## Rollout
1. Backend first. It's backward compatible: old app builds still gate everyone, so they never reach the new branch.
2. New app build (local build + `eas submit`, on go-ahead).
3. Rollback: the app build is the switch. Old builds and a reverted backend both fall back to the gate.

## Open questions
1. Withdrawals: also signed on the phone (same pattern, a smaller change), or keep needing Allow trading?
2. Web app: same change now, or after the app ships?
3. ~~Should Privy's own confirm sheet show on each trade?~~ Decided 2026-11-24: buying behaves exactly as before. One tap on Buy, no extra sheet or prompt, and every stock bought in one transaction. If the SDK forces a confirm sheet, or one signature per stock, the spike fails.

## Result
**Spike, 2026-11-24: passed.** It used the person's own signed-in wallet in a dev build against production Privy, with a batch of two zero-value `USDC.approve(0x…dead, 0)` calls, so no money moved.
- **Sending sponsored from the phone:** refused, "App secret is required for gas sponsored transactions". That's our dashboard setting, and it's the safer one to keep.
- **Signing on the phone and sending from the server:** accepted. Privy transaction `81967cbd…` was confirmed and `sponsored: true`.
- **On chain:** one transaction (`0x01ae9675…`, type 4, through the 4337 EntryPoint) with both calls in it, receipt status 1. A whole basket can go in one transaction, as today.
- **Signing:** showed no sheet or prompt.
- **Basquet's key:** not used. The request carried only the person's signature and our app secret.
- **Builder Code: confirmed.** I re-ran the batch with `experimental_data_suffix` in the signed body. Transaction `0x4cada587…` confirmed and sponsored, and its calldata contains the Basquet ERC-8021 suffix. It sits inside the bundled call, not at the very end, the same way server-sent sponsored batches carry it (`trade-check.ts` already handles that).
- **The API service has no `BASE_BUILDER_CODE`; only the worker does.** Whichever service builds the request to sign needs it, so add it to the API, or build the request in the worker.
- **A real $1 buy waits for the build.** You tap it in the app; I don't run trades with real money.

**Build, 2026-11-24.** Built in the backend and the app, committed locally, not deployed or released.
- **Backend:**
  - Migration `0047_phone_signing`: `chain_executions.signing` and `chain_executions.signature`.
  - `chain/phone-signing.ts` builds the request.
  - In `sendOnce`, a trade waits for a signature, sends it once signed, and expires after 10 minutes.
  - `privy-sender.ts` gains `sendSigned`.
  - `GET /orders/:id` now includes `toSign` while a trade waits, and `POST /orders/:id/signature` saves the signature.
  - Scheduled recurring buys (key `recurring:`) and gifts never wait for a phone.
- **App:**
  - `services/sign-trade.ts` signs while `usePlaceOrder` polls the order.
  - `lib/trade-batch.ts` refuses anything that isn't this person's trade.
  - The buy screen asks for approval only when a repeat is chosen.
  - Rebalancing no longer asks.
  - `viem` and `canonicalize` are now direct dependencies, with the same versions Privy already ships.
- **Changed from the plan:**
  - The worker stores the exact request to sign, so the API needs no Builder Code.
  - The phone signs only orders it just placed. There's no "Confirm trade" on reopening.
  - The idempotency key is part of what's signed, so the worker can resend safely after a crash.
- **Verified on Privy** with the app's real `signingMessage` and the backend's exact send: transaction `0d8a28a9…` confirmed and sponsored, and a repeat send returned the same transaction id.
- **Still to do:** deploy the backend, ship an app build, then make a real $1 buy and sell from an account without Allow trading.
