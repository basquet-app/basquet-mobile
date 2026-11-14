# Notes for reviewers and testers

## App Store review notes (App Review Information → Notes)

Basquet lets people outside the United States buy baskets of tokenized stocks on the Base network.

- Sign-in is by email one-time code through Privy. Use the demo account below; the code is fixed.
- On first sign-in the app asks where you live and whether you're a US person. US persons and US residents can't trade, and the app is not offered in the US storefront.
- A wallet on Base is created for the user by Privy (no seed phrase). Basquet pays network fees. Trades only happen when the user confirms with swipe-to-confirm.
- Money comes in through Coinbase Onramp (card or Apple Pay inside Coinbase's own flow). Basquet doesn't process card payments itself and sells no digital goods, so in-app purchase doesn't apply.
- Account deletion: Settings → Security → Delete account.
- Privacy policy and Terms: Settings → Help, and under the sign-in button.

Demo account: email `<set in Privy as a test account>`, code `<fixed code>`. The account is pre-funded with test USDC so Buy, Sell and Gift can be tried.

## TestFlight: What to Test

1. Sign in with your email code, set your name and @handle, confirm where you live.
2. Open a basket, buy $5 with swipe to confirm, and watch it fill.
3. Check Portfolio and Activity, then sell part of the basket.
4. Send a $5 gift as a link and open it on another account.
5. Build your own basket, then copy someone else's.
6. Post why you bought, react to a post, follow someone.
7. Ask a question about a basket.
8. Turn on notifications; check the alerts switch in Settings.
9. Settings → Help: open the Privacy policy and Terms.

Tell us what broke or felt confusing: help@basquet.trade.

## Google Play internal testing notes

Same flows as TestFlight. Add testers by email under Testing → Internal testing; they install from the opt-in link.
