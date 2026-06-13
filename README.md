# Payse

> **Know what your money supports before you pay.**

A minimalist Islamic **conscious checkout**, built on **Stripe's SDK** — a Stripe/Lemon Squeezy-style wrapper that adds a calm transparency step before the charge, showing where a product comes from, who owns it, and whether there are community concerns. Behind it, an AI agent researches each brand in real time, tracing it up through its parent and umbrella companies.

This repository is a **hackathon MVP**: a polished, mobile-responsive landing page plus an interactive demo of the awareness card.

## Quick start

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## What's inside

A modern SaaS landing page with these sections:

1. **Hero** — tagline, explanation, and CTAs
2. **Problem** — why conscious spending breaks down at checkout
3. **Solution** — the transparency step, point by point
4. **Demo Flow** — the 3-step visual flow
5. **Product Preview** — the real awareness card
6. **Features** — six feature cards
7. **Why It Matters** — values, without forcing decisions
8. **Final CTA** — "Make every payment more intentional"

### Interactive demo (its own multi-page flow)

Any **See Demo** / **Try the Demo** button routes into a full storefront experience:

`Storefront` → **awareness interstitial** → `Continue to Payment` → **mock Stripe checkout** → **success receipt**, with `View Alternative` branching at the awareness step.

Routes (HashRouter, so deep links / refreshes never break):

| Route | Page |
| --- | --- |
| `/` | Landing page |
| `/demo` | ExampleShop storefront (6 products) |
| `/awareness/:id` | Payse transparency interstitial |
| `/pay/:id` | Mock Stripe checkout |
| `/success` | Order receipt |
| `/intercept` | **Awareness step used by the browser extension** |

## Browser extension

Payse also ships as a **Chrome (MV3) extension** in [`extension/`](./extension).
The app is the *manual* way to check a product; the extension makes it *automatic* —
whenever any site sends you to Stripe (`checkout.stripe.com` / `buy.stripe.com`), it
first redirects you to the app's `/intercept` screen, then hands you back to the real
Stripe URL once you choose to continue. It never sees your card details. See
[`extension/README.md`](./extension/README.md) to load and demo it.

## Tech

- **React 18** + **React Router 7** + **Vite 6**
- **Tailwind CSS 3** with a custom calm palette (soft green / beige / white / dark ink)
- Manifest V3 extension (service worker), no extra runtime deps
- Fully responsive, reusable components

## Project structure

```
src/
  App.jsx                 # router: landing + demo flow + /intercept
  data/
    products.js           # store catalog, alternatives, concern levels
    merchants.js          # domain → brand transparency (for the extension)
  pages/
    Landing / DemoStore / Awareness / Checkout / Success / Intercept
  components/
    AwarenessCard.jsx     # core reusable awareness card
    CheckoutSteps.jsx     # Cart → Awareness → Payment → Done stepper
    BrandMark / Navbar / Hero / Problem / Solution / DemoFlow
    ProductPreview / Features / WhyItMatters / FinalCTA / Footer
    ui/                   # Button, Section, ConcernBadge primitives
extension/                # Manifest V3 Chrome extension
  manifest.json  background.js  popup.html  popup.js  icons/
```

## A note on language

Payse uses intentionally **measured wording** — "community concern", "reported", "confidence level", "publicly available information", "review before purchasing". It never uses absolute or extreme claims. It informs, then lets the user decide.
