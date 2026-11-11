# Releasing Basquet to the stores

Plan: TestFlight and Play internal testing first (enough for the Stocks Maxxing demo), public review once the blockers at the end are done.

- [listing.md](listing.md): store text, URLs, availability, screenshots needed.
- [review-notes.md](review-notes.md): App Review notes, the demo account, TestFlight "What to Test".
- [privacy-answers.md](privacy-answers.md): App Privacy and Data safety answers.

## One-time setup (needs your accounts)

1. **Apple Developer Program**, ideally as an organization (Apple expects finance and crypto apps from a company, guideline 5.1.1(ix)). Create the app in App Store Connect with bundle ID `app.basquet.mobile`.
2. **Google Play Console**, ideally as an organization (new personal accounts must run a 14-day closed test with 12 testers before publishing publicly). Create the app with package `app.basquet.mobile`.
3. **Expo:** `npx eas-cli@latest login`, then `npx eas-cli@latest init` here. It writes the project ID that push notifications need.
4. **EAS environments** (expo.dev → project → Environment variables), for `preview` and `production`: `EXPO_PUBLIC_API_URL`, `EXPO_PUBLIC_PRIVY_APP_ID`, `EXPO_PUBLIC_PRIVY_CLIENT_ID`, `EXPO_PUBLIC_SENTRY_DSN`, `EXPO_PUBLIC_POSTHOG_KEY`, `EXPO_PUBLIC_LANDING_URL`, and the secret `SENTRY_AUTH_TOKEN`.
5. **Privy:** app clients for iOS and Android (`app.basquet.mobile`), and a test account with a fixed code for reviewers.
6. **Push:** EAS sets up the Apple push key on the first iOS build; for Android, add the FCM credentials with `eas credentials`.

## Each release

```bash
eas build --platform ios --profile production --auto-submit       # → TestFlight
eas build --platform android --profile production --auto-submit   # → Play internal testing
```

Or run the Release workflow from GitHub Actions (needs an `EXPO_TOKEN` secret). EAS sets the build numbers.

The first Android upload has to be done by hand in the Play Console (Google's rule); download the `.aab` from the EAS build page and upload it to Internal testing. After that, `--auto-submit` works (it needs a Google service account key: `eas credentials`).

## Before public review

- Production backend live at the URL in `EXPO_PUBLIC_API_URL`, with real funding: on-ramp deposits credited to the balance, and the Aerodrome executor tested with a real trade.
- `DELETE /me` live on the backend (the app's Delete account screen already calls it).
- Privacy policy and Terms checked by a lawyer, with the company's legal name and governing law added.
- Screenshots (see listing.md).
