# Basquet mobile

The Basquet iOS and Android app: baskets of tokenized stocks on Base. Expo SDK 58, Expo Router, Uniwind, React Query, and Privy for sign-in and the embedded wallet.

## Run it against the backend

The app talks to `basquet-backend`. Start that first (see its README): `npm run dev` for the API and `npm run worker` for orders.

1. Create a Privy app (or use the existing one) at dashboard.privy.io:
   - Turn on **Email** login and **Embedded wallets** for Ethereum.
   - Under **App clients**, add an app client for the bundle ID `app.basquet.mobile` and copy its Client ID.
   - Put the App ID and the verification key in `basquet-backend/.env` (`PRIVY_APP_ID`, `PRIVY_VERIFICATION_KEY`; `PRIVY_APP_SECRET` for wallet sync).
2. Copy `.env.example` to `.env` and fill in `EXPO_PUBLIC_PRIVY_APP_ID` and `EXPO_PUBLIC_PRIVY_CLIENT_ID`. `EXPO_PUBLIC_API_URL` defaults to `http://localhost:3000`, which the iOS simulator reaches on your Mac.
3. Build and run the development app. Privy uses native modules, so Expo Go can't run it:

   ```bash
   LANG=en_US.UTF-8 npm run ios
   ```

   After the first build, `npx expo start` is enough until native dependencies change. `LANG` stops CocoaPods failing on a non-UTF-8 shell.

Add funds opens Coinbase Onramp (`POST /onramp/session`) in an in-app browser; while the backend has no CDP keys it falls back to dev funding (`ENABLE_DEV_FUNDING=true`), which credits test USDC and which production refuses.

## What's live and what isn't

| Area | Source |
| --- | --- |
| Sign-in, profile, handle | Privy + `GET/PATCH /me` |
| Baskets, stocks, charts, search | Backend catalog |
| Buy, sell, rebalance, recurring buys | `POST /orders` (polled until filled), `/recurring` |
| Portfolio, By stock, movers | `GET /portfolio`, `/portfolio/history` |
| Feed, posts, profiles, follows, bookmarks | Backend social routes |
| Gifts (send, claim, history) | Backend gifts |
| Notifications | Backend inbox |
| Activity, holders, holdings, build and copy, report and block, push devices and alerts, Ask, eligibility, Connect X, on-ramp, sell one stock | v2 endpoints (`.claude/api-contract-v2.md`); each shows its empty state on 404 until the backend ships it |
| Leaderboard | Parked (not routed), local data |

## Builds with EAS

`eas.json` has `development` (dev client, internal), `preview` (internal) and `production` profiles, each reading the EAS environment of the same name. Before the first build: run `npx eas-cli@latest init` to create the project (it writes `extra.eas.projectId` to the app config, which push notifications need), then set `EXPO_PUBLIC_API_URL`, `EXPO_PUBLIC_PRIVY_APP_ID` and `EXPO_PUBLIC_PRIVY_CLIENT_ID` in each EAS environment. Until there's a projectId the app skips push registration and logs why.

## Observability

- **Sentry** (`src/lib/observability/sentry.ts`): crashes, render errors (the root layout is wrapped), and failed queries or mutations. 4xx answers aren't reported. It's tagged with the Privy user ID only. Set `EXPO_PUBLIC_SENTRY_DSN` to turn it on. To get readable stack traces, add `SENTRY_AUTH_TOKEN` as a secret in each EAS environment and remove `SENTRY_DISABLE_AUTO_UPLOAD` from `eas.json` (it's on so builds pass without a token); the config plugin then uploads source maps (org `basquet`, project `basquet-mobile` in `app.json`).
- **PostHog** (`src/lib/observability/analytics.ts`): screen views by route, app lifecycle, and the product events `order_filled`, `order_failed`, `gift_sent`, `gift_claimed`, `basket_created` and `basket_copied`. Set `EXPO_PUBLIC_POSTHOG_KEY` (and `EXPO_PUBLIC_POSTHOG_HOST` if you're not on US cloud).
- With neither key set (local runs and tests), nothing is sent.

## CI and releases

- `.github/workflows/ci.yml` runs typecheck, lint and Jest on every push and pull request.
- `.github/workflows/release.yml` is run by hand from the Actions tab. It builds a `preview` or `production` profile on EAS, and can auto-submit production builds. It needs an `EXPO_TOKEN` repository secret (expo.dev, Access tokens).

## Commands

```bash
npx expo lint      # lint
npx tsc --noEmit   # typecheck
npm test           # Jest + Testing Library
```
