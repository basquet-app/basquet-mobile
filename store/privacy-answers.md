# Privacy answers

What to enter in App Store Connect ("App Privacy") and the Play Console ("Data safety"). It matches https://basquet.trade/privacy; if either changes, change both.

## Data collected, and why

| Data | App Store type | Play type | Linked to the user | Purpose |
| --- | --- | --- | --- | --- |
| Email address | Contact info → Email address | Personal info → Email address | Yes | App functionality (sign-in) |
| Name, @handle, photo | Contact info → Name; User content → Photos | Personal info → Name; Photos | Yes | App functionality (profile) |
| Country, US-person answer | Other data | Personal info → Other info | Yes | App functionality (eligibility) |
| Wallet address, trades, balances, gifts | Financial info → Other financial info | Financial info → Purchase history / Other | Yes | App functionality |
| Posts, reactions, reports | User content → Other user content | Messages / Other user-generated content | Yes | App functionality |
| Questions asked in Ask | User content → Other user content | Other user-generated content | Yes | App functionality |
| Account ID | Identifiers → User ID | Personal info → User IDs | Yes | App functionality, analytics |
| Push token | Identifiers → Device ID | Device or other IDs | Yes | App functionality (notifications) |
| Screens and taps | Usage data → Product interaction | App activity → App interactions | Yes | Analytics |
| Crash and error reports | Diagnostics → Crash data, Performance data | App info and performance → Crash logs, Diagnostics | No | App functionality |
| IP address | (not a separate type; covered by the above) | (not a separate type) | — | Security, add funds |

## Other answers

- **Tracking (App Store):** No. Nothing is used for advertising or shared with data brokers. No App Tracking Transparency prompt.
- **Data sold (Play):** No.
- **Encrypted in transit (Play):** Yes (HTTPS only).
- **Users can request deletion (Play):** Yes, in the app and at https://basquet.trade/delete-account.
- **Shared with third parties (Play):** Play counts service providers acting on your behalf as not "shared". Privy, Coinbase, Anthropic, Sentry, PostHog, Expo and Railway are service providers.
- **Export compliance (App Store):** already answered in the build (`ITSAppUsesNonExemptEncryption = false`, standard encryption only).
