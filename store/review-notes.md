# Notes for reviewers and testers

## App Store review notes (App Review Information → Notes)

Basquet lets people outside the United States buy baskets of tokenized stocks on the Base network.

- Sign-in is by email one-time code through Privy. Use the demo account below; the code is fixed.
- On first sign-in the app asks where you live and whether you're a US person. US persons and US residents can't trade, and the app is not offered in the US storefront.
- A wallet on Base is created for the user by Privy (no seed phrase). Basquet pays network fees. Trades only happen when the user confirms with swipe-to-confirm.
- Money comes in as USDC sent on Base to the user's own wallet address (Deposit screen). Basquet takes no card payments in the app and sells no digital goods, so in-app purchase doesn't apply.
- Account deletion: Settings → Delete account (at the bottom).
- Privacy policy and Terms: Settings → Help, and under the sign-in button.

Demo account: the email and its fixed one-time code are in the Sign-in information fields. It can be used from any location, including the US. It has no USDC balance, because trades use real money on Base mainnet. Without a balance you can browse baskets and stocks, see their charts, read the Feed, use Ask, build a basket, and open Buy: with no balance, the Buy screen shows Deposit where swipe-to-confirm would be. If you'd like to complete a buy, reply here and we'll fund the account.

## TestFlight: What to Test

Paste into App Store Connect → TestFlight → the build → Test Details → What to Test (4,000 characters max).

```
Thanks for testing Basquet! Basquet lets you buy baskets of real tokenized stocks on Base with USDC. This is a live build: trades use real money, so start with $5.

BEFORE YOU START
- Basquet isn't available to US persons or in the US and a few other countries.
- To buy, you need a little USDC on the Base network.

1. GET STARTED
- Swipe through the intro and sign in with your email code.
- Set your name, @handle and photo, and confirm your country.
- Optional: connect your X account in Settings.

2. ADD MONEY
- Tap Deposit, copy your address and send USDC on Base (Base network only). Your balance and Activity update within a few minutes.

3. BUY A BASKET
- Browse Baskets, open one and look at its chart (1H, 1D, 1M, 1Y) and what's inside.
- Tap Buy, enter $5 or more, and swipe to confirm. Watch the steps finish and the success screen.
- Optional: set it to repeat weekly or monthly while buying.
- Add a note on the success screen; it shows on the feed.

4. YOUR PORTFOLIO
- Portfolio shows your total, a chart with B, S and G marks for your buys, sells and gifts, your baskets and recurring buys.
- Prices refresh about every 15 seconds while the app is open.
- Tap any stock to open its page.

5. SELL AND REBALANCE
- Open a basket you own and sell part of it, or sell one stock from it.
- If a basket shows "Rebalance needed" next to its name, tap it to see what drifted, then rebalance.

6. GIFTS
- Gift a basket by @handle, email or link. The other person claims it in the app and the stocks arrive in their wallet.

7. MAKE YOUR OWN
- Build a basket: pick stocks, set the weights, save. You can edit the weights later.
- Copy someone else's basket from Live on Home or the ... menu on a basket.

8. SOCIAL
- On Feed, react to trades, follow people and check the Following tab.
- Share a basket or trade card to X, or copy it as an image.

9. ASK
- Ask a question about your portfolio or a basket.

10. SETTINGS
- Notifications: allow them, then turn each kind on or off.
- Hide balances with the eye icon, withdraw USDC to another wallet, contact support, or delete your account at the bottom of Settings.

TELL US
Anything that broke, felt slow or was confusing, ideally with a screenshot: take a screenshot and tap Share Beta Feedback, or email help@basquet.trade.
```

## Google Play internal testing notes

Same flows as TestFlight. Add testers by email under Testing → Internal testing; they install from the opt-in link.
