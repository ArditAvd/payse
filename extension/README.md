# Payse — Chrome Extension

An optional companion to the Payse checkout. Payse itself is a conscious checkout built
on Stripe's SDK — but this extension brings the same transparency step to *other* stores:
whenever any site hands you off to Stripe, it first shows you the Payse awareness step so
you can review before you pay, then hands you back to that store's own checkout.

## How it works

```
You click "Pay" on some store
        ↓
Browser starts navigating to checkout.stripe.com / buy.stripe.com
        ↓
Payse (service worker) intercepts the navigation  ← background.js
        ↓
Redirects the tab to the app's awareness step
   <appURL>/#/intercept?next=<original Stripe URL>&merchant=<store domain>
        ↓
You review transparency info  ← the Payse app (/intercept route)
        ↓
"Continue to Payment" → forwards you back to the original Stripe URL
   (with a #bp_ok marker so the extension lets it straight through)
```

The extension is intentionally thin — all of the UI lives in the Payse app, so
the manual demo and the auto-intercept share exactly one experience. It only ever
sees Stripe navigation URLs and the merchant's domain; **it never sees card details.**

## Install (developer mode)

1. Start the app so the awareness screen has somewhere to live:
   ```bash
   npm install && npm run dev      # serves http://localhost:5173
   ```
2. Open `chrome://extensions`, enable **Developer mode** (top-right).
3. Click **Load unpacked** and select this `extension/` folder.
4. Pin **Payse** to your toolbar.

> Icons are pre-generated. To regenerate them: `node scripts/gen-icons.mjs`.

## Configure

Open the popup:

- **Protection** — toggle interception on/off.
- **Payse app URL** — defaults to `http://localhost:5173`. Point this at your
  deployed app for real use, then **Save**.
- **Preview the awareness step** — opens the awareness screen with a sample merchant,
  so you can demo the UI without a live Stripe checkout.

## Demo it for real

The extension triggers on top-level navigations to **`checkout.stripe.com`** and
**`buy.stripe.com`** (Stripe Checkout & Payment Links — the "redirect to Stripe"
pattern). Two easy ways to trigger it during a presentation:

- **Fastest:** click **Preview the awareness step** in the popup.
- **End-to-end:** open any Stripe **Payment Link** (a `https://buy.stripe.com/…` URL,
  free to create in Stripe test mode). The extension will catch it and route you
  through Payse first; "Continue to Payment" hands you back to the real link.

Merchants you don't have data for show an honest **"No community data yet"** card with
a few things worth checking — and still let you continue. Sample domains with rich
data live in `src/data/merchants.js` (e.g. `examplebrand.com`).

## Scope & notes

- Embedded Stripe Elements (where the card form is inlined and there's *no* navigation
  to a Stripe domain) can't be intercepted by design — there's no hand-off to catch.
  The model here is the redirect-to-Stripe flow.
- Want more trigger domains (e.g. a custom checkout domain)? Add them to
  `host_permissions` and the `FILTER` in `background.js`.
- This is a hackathon MVP: brand data is illustrative, framed as *community reports*
  and *confidence levels* rather than absolute claims, and no real payment is processed.
