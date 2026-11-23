# Creator fee on basket buys

## Goal
When someone buys a basket another person made, a small share of the buy goes to that basket's maker in USDC on Base. Makers get a reason to build and share good baskets, and buyers see exactly what they pay and who receives it.

## Context
- **Who the creator is.** `baskets.curatorId` (`basquet-backend/src/db/schema/catalog.ts`) is the maker.
  - `curated = true` marks Basquet's own picks.
  - `copiedFromId` marks a copy. Copies stay out of discovery and the leaderboard.
  - `unlistedAt` is set when the maker deletes their account.
- **How a buy runs today.**
  - `placeOrder` (`src/modules/orders/placement.ts`) locks the user and holds the full amount (`user:<id>:cash` → `user:<id>:hold`). It writes the legs from `splitByWeights` (`legs.ts`), then queues `executeOrder`.
  - `executeOrder` (`execute-order.ts`) calls `executor.execute`, which trades every leg from the buyer's own Privy wallet as one atomic batch (`chain/aerodrome-executor.ts`).
  - `postBuy` (`settle.ts`) moves `hold` → `world:market`. What's left over goes back to cash, and `addCost` records the cost basis.
- **Moving USDC between wallets is already allowed.** `ChainExecutor.transfer` exists (used for gifts), and Basquet's Privy policy (`chain/privy-policy.ts`) already allows a USDC `transfer` of up to $10,000 to any address. Adding a fee call to the batch needs no policy change.
- **Ledger.** Entries are append-only, and every `txnKey` sums to zero per asset (`src/ledger/ledger.ts`). A user's `cash` mirrors the USDC in their wallet.
- **Fee copy today.**
  - The Fees lesson (`basquet-mobile/src/constants/lessons.ts`) only talks about network fees ("We pay the network fees").
  - Order detail shows "Network fee $0.00 · paid by Basquet".
  - Other "No network fees" lines appear on Withdraw, StartCard, PlanCard, ClaimReady and StockSellRow. All of them stay true, because the creator fee isn't a network fee.
- **Constraints.**
  - The Stocks Maxxing submission is due Dec 5. Its rules disqualify manipulated traction and ban promising returns.
  - Two EAS iOS builds are left in November.
  - Files stay under 150 lines. Tailwind only.

## Scope
- **In:**
  - Fee on **buy** orders, including recurring buys, which go through the same `placeOrder`, and gift claims, which are charged like a buy.
  - Fee shown before buying, on mobile and web.
  - Fee on the order detail screen.
  - Earnings rows in the maker's Activity.
  - A "Creator fee" paragraph in the Fees lesson.
- **Out:**
  - Sells, sell_stock and rebalances. The maker earns once, when someone puts money in.
  - Makers setting their own rate: the rate is fixed.
  - Payout schedules: fees land in the maker's wallet with the trade.
  - Creator dashboards or charts.
  - Push notifications for each fee.

## Rules (proposed)
- Rate: **0.5% (50 bps)** of the buy amount. It's a global setting, `CREATOR_FEE_BPS`, which defaults to 0 (off).
- No fee when:
  - the buyer is the maker,
  - the basket is `curated` (Basquet's own),
  - the basket is unlisted, or
  - the maker has no wallet.
- On a copy, the copy's own maker receives the fee. That's usually the buyer, so in practice there's no fee.
- The fee comes **out of** the amount entered: a $25 buy is $24.875 of stocks plus $0.125 to the maker, so the total stays what the person typed.
- On a buy placed from an app (`POST /orders`), the fee is charged only if the order sends the `creatorFeeBps` it showed and that number matches the server's. Older app builds and web versions that don't show the fee send nothing, so they're never charged a fee they didn't see.
- Recurring buys and gift claims are placed by the server, so they're always charged at the current rate. On a gift, the fee comes out of the gift amount and is paid from the sender's wallet in the same batch. There's no fee when either the sender or the claimer is the maker.

## Approach
**Backend** (`basquet-backend`)
1. **Migration and `src/db/schema/orders.ts`:** add three nullable columns to `orders`: `fee_micros`, `fee_bps` and `fee_recipient_id` (uuid, references `users`). Add a check that `fee_micros >= 0`.
2. **`src/config.ts`:** add `CREATOR_FEE_BPS` (an integer from 0 to 100, default 0).
3. **New `src/modules/orders/creator-fee.ts`:** a pure function `creatorFeeFor({ basket, buyerId, amountMicros, acceptedBps, bps })` that returns `{ bps, micros, recipientId } | null`.
   - It applies the rules above.
   - `micros` is `amount * bps / 10000`, rounded down.
4. **`plans.ts` (buy plan):**
   - Look up the recipient's wallet and call `creatorFeeFor`.
   - Split the legs over `amount − fee`.
   - The hold stays the full amount.
   - Pass `fee*` on to `insertOrder` (`orders.repo.ts`), and add `creatorFeeBps` to the fingerprint (`fingerprintOf`).
5. **`orders.routes.ts`:**
   - `POST /orders` accepts an optional `creatorFeeBps`.
   - `toOrderDto` adds `fee: { amount, bps, recipient: { handle } } | null`.
6. **`chain/executor.ts`:** `ExecutionRequest` gets an optional `fee?: { to: string; amountMicros: bigint }`.
   - `aerodrome-executor.ts` appends one USDC `transfer(to, amount)` call to the same batch, after the swaps. The batch is atomic, so the fee moves only if every leg fills, and the preflight simulation covers it.
   - `simulated-executor.ts` echoes it back.
7. **`execute-order.ts`:**
   - Look up the recipient's wallet when the order runs. If it's gone, drop the fee, and that amount goes back to cash with the remainder.
   - The spend check becomes `spent + fee ≤ held`.
   - `filledMicros` and `addCost` both use `spent + fee`, since that's what left the buyer's cash.
8. **`settle.ts` (`postBuy`):** add the pair `hold −fee` / `user:<maker>:cash +fee` inside the same `order:<id>:fill` txn, so the fill and the fee post together or not at all.
9. **Catalog basket DTO** (`catalog` routes): add `creatorFee: { bps, handle } | null`, worked out for the viewer. It's null for the maker's own baskets, curated baskets and when the fee is off.
10. **`activity.service.ts`:** add a new item kind, `creator_fee`.
    - It's read from filled orders where `fee_recipient_id = me`.
    - Title: "Earned from {basket}". Amount: +fee. Id: `fee:<orderId>`.
    - It doesn't name the buyer, because buys are private.

**Mobile** (`basquet-mobile`)
11. **`src/api/types.ts` and the mappers:** add `OrderDto.fee`, `BasketDto.creatorFee`, and the `creator_fee` activity kind with the `deposit`-style icon in lime.
12. **Buy form** (`features/trading/OrderSplit.tsx` / `OrderForm.tsx`):
    - Show a line "Creator fee 0.5% · $0.13 to @nia", then "Stocks $24.87" (amounts are examples).
    - The legs preview splits `amount − fee`.
    - `useOrder.ts` sends `creatorFeeBps`.
13. **`OrderDetail.tsx`:** add a "Creator fee" row (`$0.13 · to @nia`) before Total, only when `order.fee`. The network fee row stays as it is.
14. **Activity:** `creator_fee` rows show under All and open the order detail (`/activity/fee%3A<orderId>`). The view is maker-safe: it shows the basket, amount, time and Basescan link, but no buyer.
15. **`lessons.ts`, Fees lesson:** add "Baskets made by other people carry a 0.5% creator fee on buys, paid to the maker. Basquet's own baskets and your own baskets have none. You see the fee before you buy." Change the summary to "No network fees; makers earn 0.5%".

**Web** (`basquet-web`, minimal style kept)
16. On the buy form, add the same fee line and send `creatorFeeBps`. Add the lesson text. There's no earnings UI on web.

## Data and API changes
- **Migration:** three nullable columns on `orders`. This is additive.
- **`POST /orders`:** an optional `creatorFeeBps: number`. Missing means no fee.
- **`GET /orders/:id` and `POST /orders`:** a `fee` object, or null.
- **Basket DTO:** `creatorFee`, or null.
- **`GET /activity`:** a new kind, `creator_fee`. Older apps fall back to a generic row. **Assumption:** the mapper's default icon handles unknown kinds; check before shipping.
- **Env:** `CREATOR_FEE_BPS` on the API and the worker.
- **No Privy policy change**, because USDC transfers are already allowed.

## Edge cases and failure modes
- **Trade rejected or reverted:** the batch is atomic, so no fee moves. `postRelease` returns the full hold, as it does today.
- **Partial spend:** the remainder is `held − spent − fee`, back to cash.
- **Maker deletes their account between placing and running:** there's no wallet, so the fee is dropped and goes back to cash. The order still fills.
- **Rate changes between viewing and buying:** the `creatorFeeBps` sent doesn't match, so the order fails with 409 "The creator fee changed. Check the new amount and try again." The app refetches the basket.
- **Tiny buys:** at the $5 minimum the fee is $0.025. USDC's 6 decimals hold it exactly.
- **Self-dealing:** buying your own basket costs no fee, so there's nothing to farm. Two accounts buying each other's baskets earn only 0.5% of their own money, which is a loss.
- **Retries:** the fee rides in the same idempotent `executionId` batch and the same ledger key, so it can't be paid twice.
- **$10,000 Privy cap:** an order is capped at $10,000, so a fee can't reach the cap.

## Invariants
- The ledger sums to zero for every txn and asset. The fee posting lives inside `order:<id>:fill`.
- `legs total + fee = amount`, and `spent + fee ≤ held`.
- A fee is charged only when the client sent the same `creatorFeeBps` the server would charge.
- The fee reaches only the basket's `curatorId` wallet, never an address taken from the request.
- The fee is never more than `CREATOR_FEE_BPS` (capped at 100 bps in config) of the order amount.

## Acceptance criteria
- [x] With `CREATOR_FEE_BPS=50`, a $25 buy of someone else's basket fills $24.875 of stocks, sends $0.125 USDC to the maker's wallet in the same transaction, and the ledger balances.
- [x] No fee on your own basket, a curated basket, an unlisted basket, sells or rebalances. A gift claim of someone else's basket pays the fee out of the gift amount.
- [x] An order without `creatorFeeBps` (an old client) pays no fee.
- [x] The buy form shows the fee line before confirming. Order detail shows a "Creator fee" row.
- [x] The maker's Activity shows "Earned from {basket} +$0.13", and their cash balance goes up by the fee.
- [x] A failed trade moves no fee and returns the full amount.
- [x] The Fees lesson explains the fee on mobile and web.
- [x] Typecheck, lint and tests pass in all three repos. No file is over 150 lines.

## Test plan
- **Backend unit tests:**
  - `creatorFeeFor`: every rule and rounding.
  - `splitByWeights` over `amount − fee`.
  - `postBuy` with a fee balances.
- **Backend integration tests (simulated executor):**
  - A buy with a fee: the order, the ledger, and the maker's activity.
  - A rejected buy: no fee.
  - A mismatched `creatorFeeBps`: 409.
  - A missing `creatorFeeBps`: no fee.
  - The maker's wallet disappears before execution.
- **Aerodrome executor:**
  - A unit test that the batch ends with the USDC transfer.
  - `trade-check.cli.ts` dry run (simulation only) with a fee.
- **Simulator:** sign in as one seed user and buy another seed user's basket. Check the form, the order detail, and the maker's Activity after switching accounts.
- **Web:** the buy form at 375 and 1280 widths, in Safari.

## Rollout
1. Deploy the backend with `CREATOR_FEE_BPS=0`. Nothing changes for anyone.
2. Ship web, and the mobile app in the next local EAS build (only on your go-ahead).
3. Set `CREATOR_FEE_BPS=50`. Only clients that show the fee are charged.
4. Rollback: set it back to 0. The columns can stay.

## Open questions
Answered on 2026-11-23:
1. Rate: fixed at 0.5% for everyone.
2. Curated baskets: no fee.
3. Gift claims: charged like a buy.
4. Timing: before Dec 5.
5. Compliance: no extra check needed.

## Result
Built on 2026-11-23. Nothing is committed or deployed. `CREATOR_FEE_BPS` defaults to 0, so fees stay off until it's set.

- **Backend:**
  - Migration `0046_creator_fee`: `fee_micros`, `fee_bps` and `fee_recipient_id` on `orders`, with an index on `(fee_recipient_id, created_at)` and a range check.
  - New `src/modules/orders/creator-fee.ts` holds the rules.
  - The buy plan splits the legs over `amount − fee`.
  - The executor appends a USDC `transfer` to the swap batch and checks in the receipt that the fee moved exactly.
  - `postBuy` posts the fee in the same `order:<id>:fill` txn, inside one hold debit, because the ledger allows one row per account per txn.
  - `creator_fee` rows in Activity.
  - `fee` on the order DTO and `creatorFee` on basket cards.
- **Mobile:**
  - Fee row in the buy split, also shown on the gift claim screen, which uses the same split.
  - "Creator fee" row on order detail.
  - The `fee:` earning detail screen (`EarningDetail`).
  - Lesson text.
- **Web:** the fee line on the buy panel and buy modal, `creatorFeeBps` sent with buys, and the lesson text.
- **Differences from the spec:**
  - Basket cards show no fee when the maker has no wallet, because that maker can't be paid.
  - The basket card's rate is set once at boot (`showCreatorFee`). The money paths take it as an explicit argument.
- **Checked:**
  - Backend: 72 test files pass, including the new `creator-fee` and `aerodrome-fee` tests.
  - Mobile: tsc, lint and Jest pass (40 suites).
  - Web: tsc, lint and vitest pass.
  - Simulator, local backend with the simulated executor and the fee at 50 bps: a $20 buy of a seed maker's basket showed the fee line and filled with $0.10 to the maker. The maker's cash went up by $0.10, the ledger stayed balanced, the order detail showed the fee, and the maker's `/activity` had the earning.
- **Not checked:**
  - A real on-chain fee transfer through Aerodrome. Only unit-tested; the `trade-check` dry run wasn't run.
  - The web buy panel at desktop width. The line was confirmed in the page, not by eye.
- **Follow-ups:**
  - At $5 the fee is $0.025, but both apps round it to "$0.03" for display.
  - A gift whose sender made the basket shows a fee on the claim screen that isn't charged.
