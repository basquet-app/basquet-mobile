# Activity: date groups, filters and order detail

## Goal
Activity becomes the place to check where your money went. Rows are grouped by day and can be filtered by kind. Tapping an order, withdrawal or deposit opens a detail screen showing what happened: shares per stock, average price, fee, status and times, with a Basescan link. Today a tap jumps straight to Basescan, which most people can't read.

## Context
- Design: the Figma file *Basquet Mobile*, section **Signed in · Menu and settings**, top row. Frames: `Activity · Filled`, `Activity · Gifts filter`, `Order detail · Buy`, `Order detail · Processing` and `Order detail · Withdrawal`. Stock prices and order IDs in the frames are sample data.
- Mobile today:
  - `src/app/activity.tsx` shows one flat `GlassList` of `GlassRow`s.
  - A row opens `item.txUrl` in `WebBrowser` when there is one, otherwise `item.href`.
  - Data comes from `useActivity()` (`src/services/activity.ts`), which calls `GET /activity`.
  - Mapping is `toActivity` in `src/api/mappers.ts`, which turns the DTO's detail and time into one string (`"Completed · 2h"`).
- Backend today (`basquet-backend`):
  - `GET /activity` (`src/modules/activity/activity.service.ts`) returns up to 50 items: `{ id, kind, title, detail, amount, href, txHash, createdAt }`. `id` is prefixed with the item type: `order:<uuid>`, `withdrawal:<uuid>`, `deposit:<ledgerId>`, or `gift:<uuid>:sent|received|claimed`.
  - `GET /orders/:id` already returns `legs[]` with `ticker, side, amount, shares, price` (`toOrderDto` in `src/modules/orders/orders.service.ts`). The mobile `OrderDto` type only declares `ticker, price`.
  - `GET /withdrawals/:id` returns one withdrawal, scoped to the caller.
  - Orders have no `filledAt`. `updatedAt` is written on every status change, including the fill.
- Fees: the network fee is paid by Basquet (the "Fees" lesson in `src/constants/lessons.ts`; Withdraw shows "Fee $0.00"). Neither Basquet nor the network charges a trading fee. Price movement is shown through the filled amount and the average price.
- Constraints:
  - Stocks Maxxing submission is due Dec 5.
  - Shipping needs a local EAS build (cloud builds are used up until Dec 1).
  - Files stay under 150 lines.
  - Tailwind classes only.

## Scope
- **In:**
  - Date groups: Today, Yesterday, then "Nov 18". Dates from a past year read "Nov 18, 2025".
  - Filter chips: All, Buys, Sells, Gifts, Deposits, Withdrawals.
  - `/activity/[id]` detail screen for orders (buy, sell, sell_stock, rebalance), withdrawals and deposits.
  - Processing, failed and completed states.
  - Additive backend fields: `updatedAt` on orders, `source` on deposits.
- **Out:**
  - Gift detail: gift rows keep opening `/gifts`.
  - Search, pagination past 50 items, CSV export.
  - The web app (it keeps its minimal style).
  - Push deep links into the detail screen.

## Approach
1. **Backend**, `src/modules/orders/orders.service.ts`: `toOrderDto` adds `updatedAt: order.updatedAt.toISOString()`.
2. **Backend**, `activity.service.ts`: each deposit item adds `source: "card" | "wallet"`, taken from its `txnKey` prefix (`deposit:onramp:` means card, `deposit:wallet:` means wallet). This lets the deposit detail render from the list without a new route.
3. **Mobile types**, `src/api/types.ts`:
   - `OrderDto.legs` becomes `{ ticker; side: "buy" | "sell"; amount: string; shares: string | null; price: string | null }[]`.
   - `OrderDto` adds `updatedAt`.
   - `ActivityDto` adds `source?`.
   - Add `WithdrawalDto` if it isn't declared yet.
4. **Mobile mapping**, `src/types/portfolio.ts` and `src/api/mappers.ts`:
   - `ActivityItem` gains `kind`, `createdAt` (ISO), `time` (the clock time, e.g. "2:14 PM"), `status` (`detail` as is), `pending` and `txHash`.
   - The list row line becomes `status · time`, where today it is `detail · timeAgo`. Inside a date group, a clock time reads better than "2h".
5. **Pure helpers** in a new `src/lib/activity-groups.ts`:
   - `groupByDay(items, now)` returns `{ label, items }[]`, using the device's time zone.
   - `FILTERS` maps each chip to kinds: Buys = buy; Sells = sell, sell_stock; Gifts = gift_*; Deposits = deposit; Withdrawals = withdrawal. Rebalances show only under All.
   - `matchesFilter(item, filter)`.
6. **Routes:** move `src/app/activity.tsx` to `src/app/activity/index.tsx`, and add `src/app/activity/[id].tsx`.
7. **List**, `activity/index.tsx`:
   - A `ScrollView` strip of the existing `Chip` component (`src/components/ui/Chip.tsx`).
   - One `Section`-style date label plus a `GlassList` per group, reusing `GlassRow` and `IconChip`.
   - Order, withdrawal and deposit rows push `/activity/<encoded id>`. Gift rows keep their `href`.
   - A pending row's status line uses `text-amber`.
8. **Detail**, in a new `src/features/activity/` folder, each file under 150 lines:
   - `useActivityDetail(id)` parses the id prefix:
     - `order:` fetches `GET /orders/:id`. While `isPending(order)`, it polls with `waitForOrder` from `src/services/orders.ts`.
     - `withdrawal:` fetches `GET /withdrawals/:id`.
     - `deposit:` reads the item from the cached `activityQuery`.
   - `DetailHero`: `IconChip` (56px), a line such as "Bought Everyday Tech", the amount in `text-display-xl`, and a status pill (Completed in lime, Processing in amber, Failed in `down`).
   - `OrderDetail`:
     - `DetailRows` (`src/components/dialogs/DetailRows.tsx`): Placed, Filled (only when filled), Paid from Cash or Paid to Cash, Network fee "$0.00 · paid by Basquet", Total.
     - Then "What you got" for a buy or "What you sold" for a sell: per leg, `StockIcon`, name, "`shares` shares · avg `price`", and the leg amount. A rebalance shows both a Sold and a Bought group.
     - Then the order ID with a copy button, and the buttons **Buy again** (buys only, goes to `/buy/<basketId>`) and **View on Basescan**.
   - `WithdrawalDetail`: To (copy), Network Base, Sent, Network fee $0.00, They receive "`amount` USDC", Transaction (copy). Then the note "Transfers on Base can't be reversed." and **View on Basescan**.
   - `DepositDetail`: From Card or Wallet, Network Base, Received, Amount, and Transaction (copy) when there is a hash.
   - Copy uses the existing clipboard pattern from Deposit's address copy, with a toast "Copied".
9. **Basescan URL**: reuse whatever helper builds `txUrl` today, so there is one place for the explorer host.

## Data and API changes
- `GET /orders/:id` and `POST /orders`: the order gains `updatedAt: string`. This is additive, and the web and older app builds ignore it.
- `GET /activity`: deposit items gain `source: "card" | "wallet"`. Additive.
- No schema changes, migrations, env vars or new routes.

## Edge cases and failure modes
- **Empty list:** keep the current `EmptyState`.
- **Empty filter result:** a small empty line such as "No gifts yet", with the chips still visible.
- **Loading:** list skeleton as today. Detail shows `GlassRowSkeleton` rows under a hero skeleton.
- **Order still processing:** amber pill and "Price: set when the order fills". Polling stops after about a minute, as `waitForOrder` does, and the pill stays Processing.
- **Failed order:** red pill, and `failureReason` shown in a `DetailRows` row "Reason". No Basescan button if there is no `txHash`.
- **Leg without shares or price yet:** show "—", not "0".
- **Withdrawal `created`** (sending): pill "Sending", no tx yet. **`failed`:** pill and reason.
- **Order or withdrawal not found or not yours** (404): "Couldn't find this" `LoadFailed` with Back.
- **Network error:** `LoadFailed` with retry.
- **Old app builds:** unaffected, because all fields are additive.
- **Ids with `:`:** encode with `encodeURIComponent` in the route.

## Invariants
- Detail amounts come only from the server DTO and are never computed on the device. Total is `filled ?? amount`, and leg values are `leg.amount`.
- The detail screen only ever reads the caller's own records. The backend routes already scope by `currentUser`, and the app doesn't fall back to another source.

## Acceptance criteria
- [x] Activity shows date headers: Today, Yesterday, then "Mon D". Rows show `status · clock time`.
- [x] Filter chips filter the list. All is selected by default. Rebalances show only under All.
- [x] Tapping a buy opens the detail screen with Placed and Filled times, Total, Network fee "$0.00 · paid by Basquet", and one row per stock with shares and average price that match `GET /orders/:id`.
- [x] A processing order shows an amber pill and switches to Completed by itself when the worker fills it.
- [x] A withdrawal opens its detail with a copyable address and hash, and View on Basescan opens the right transaction.
- [x] A deposit opens its detail with its source (Card or Wallet).
- [x] Gift rows still open Gifts.
- [x] Failed and not-found states render, with no crash.
- [x] Typecheck, lint and Jest pass. No file is over 150 lines.

## Test plan
- **Jest:**
  - `activity-groups.test.ts`: day boundaries around midnight, past-year labels, each filter's kinds.
  - Mapper tests for the new fields.
  - Detail render tests with a mocked `api`: filled buy, pending buy, failed order, withdrawal, deposit, 404.
- **Backend:** a test that `toOrderDto` includes `updatedAt`, and that the activity deposit `source` is right for both key shapes.
- **Simulator** (iPhone 17 Pro Max), local backend with the simulated executor:
  - Run a buy and watch Processing turn into Completed.
  - Run a sell, a rebalance and a withdrawal.
  - Try every chip.
- **By hand:** compare the Activity and detail screens side by side with the Figma frames and list any differences.

## Rollout
1. Deploy the backend first. The changes are additive and safe for the current app and web.
2. Merge the mobile change and test it in the simulator.
3. Ship the mobile app in the next local EAS build, alongside other fixes. Build only on your go-ahead.
4. Rollback: revert the mobile commit. The backend fields can stay.

## Open questions
1. ~~Deposit detail~~: built as planned (approved with "add it to the app").
2. ~~Buy again~~: kept on completed buys.
3. Should this go into the next TestFlight build before Dec 5? Not built yet; waits for a go-ahead.

## Result
Built on 2026-11-21. Nothing is committed or deployed yet.

- **Backend:** `toOrderDto` adds `updatedAt`. Activity deposits add `source`, which is `card` for onramp deposits, `wallet` for wallet deposits, and `null` for dev and seed credits (that third value isn't in the spec). Tests were added to `orders`, `activity` and `onramp-deposits`.
- **Mobile:**
  - Routes: `src/app/activity/index.tsx` (chips and date groups) and `src/app/activity/[id].tsx`.
  - New `src/features/activity/` folder: `ActivityRow`, `useActivityDetail`, `OrderDetail`, `OrderLegs`, `TransferDetail` (withdrawal and deposit), `DetailHero`, `StatusPill`, `CopyValue`.
  - New lib files: `src/lib/activity-groups.ts` and `src/lib/explorer.ts`.
  - Changes to shared components: `GlassRow` gets `detailClassName`, `IconChip` gets an `lg` size, and the line icons gain `external` and `clock`.
- **Differences from the spec:**
  - Sells now use the `minus` icon and rebalances the `repeat` icon, to match the Figma frames.
  - The list's second line hides "Completed", "Sent" and "USDC", which the row's icon and title already say.
  - Only a claimed gift carries a +. The "sent you a gift" row doesn't, because that gift isn't yours until you claim it, and it may be cancelled.
  - The detail screen polls with React Query's `refetchInterval` (1.5s, about a minute) instead of `waitForOrder`.
- **Checked:**
  - Mobile: `tsc`, lint (no new warnings) and Jest (127 tests) pass.
  - Backend: `tsc` passes, and so do the three changed test files.
  - Simulator (iPhone 17 Pro Max, local backend with the simulated executor): the list, the Gifts filter, the buy detail, the rebalance detail (Sold and Bought) and the withdrawal detail all render as designed.
  - Not seen live in the simulator: a processing order switching to Completed, and the failed and not-found screens. Jest covers those.
