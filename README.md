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

Add funds uses the backend's dev funding (`ENABLE_DEV_FUNDING=true`), which credits test USDC; production refuses it.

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
| Build a basket, Ask, Leaderboard (parked), Activity | Local data or empty: no backend endpoint yet |

## Commands

```bash
npx expo lint      # lint
npx tsc --noEmit   # typecheck
npm test           # Jest + Testing Library
```
