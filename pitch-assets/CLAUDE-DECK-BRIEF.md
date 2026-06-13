# Payse — Pitch Deck Brief (for Claude.ai)

Everything you need to generate the deck in Claude.ai. **How to use:**
1. Open a new chat at **claude.ai**.
2. Attach the 7 PNGs from `pitch-assets/screenshots/`.
3. Paste the **PROMPT** block below.
4. Iterate ("make slide 5 bolder", "add a market slide", etc.). Ask for it as an
   **HTML artifact** so it renders live; you can present it or export to PDF.

---

## ▶ PROMPT (paste this into Claude.ai)

> Design a polished 9-slide investor/hackathon pitch deck for **Payse** as a single
> self-contained **HTML artifact** (16:9 slides, arrow-key navigation, one slide per
> screen, clean typography). Use the brand system and slide-by-slide content below.
> I've attached real product screenshots — place the relevant screenshot on its slide,
> framed in a subtle browser/device mockup. Keep it minimal, calm, and premium. Output
> the full HTML so I can present it full-screen and export to PDF.
>
> (brand + slides pasted below)

---

## Brand system

- **Name:** Payse — *"pay + pause."* A conscious checkout built on **Stripe's SDK** that
  adds a transparency step before the charge.
- **Tagline:** *Know what your money supports — before you pay.*
- **Logo:** a rounded square in deep sage green with a beige **pause mark** (two vertical
  rounded bars), or the letter **P**. Wordmark "Payse".
- **Palette (hex):**
  - Sage green (primary): `#3a6843` · darker `#305337` · light bg `#f3f7f3` / `#e3ede4`
  - Sand / cream (backgrounds): `#fbf9f4` · `#f6f1e7` · borders `#ece3d0`
  - Ink (text): `#1c2620` · soft `#46544c` · faint `#6b7872`
  - Accents for concern level: amber `#d97706` (medium), rose `#e11d48` (high), sage (low)
- **Type:** Display = *Plus Jakarta Sans* (bold/extrabold headings); Body = *Inter*.
- **Style:** generous whitespace, rounded cards (16–32px radius), soft shadows, a very
  faint dotted background texture, calm and trustworthy. No harsh borders, no neon.

## Tone rules (important)

Measured, never alarmist. Use "community concern", "reported", "confidence level",
"publicly available information". Never absolute claims, never "haram". Payse **informs
and offers a better option**, then lets the user choose.

---

## Slide-by-slide content

**Slide 1 — Title**
- Logo + "Payse"
- Tagline: *Know what your money supports — before you pay.*
- Sub: *A conscious checkout — powered by Stripe, with a transparency step built in.*

**Slide 2 — Problem** — heading: *Conscious spending breaks down at checkout.*
- 🤲 The intention is there — people want to spend in line with their values.
- ❓ But the moment is blind — at checkout you don't know the company, country, or owner.
- ⏱️ Research comes too late — the info exists, it's just never there when it matters.

**Slide 3 — Solution** — heading: *One transparency step, exactly when it matters.*
- Payse is a full checkout built on **Stripe's SDK** — with a transparency step before
  the charge. Shows where a product comes from, who owns it, and a simple concern level.
- Visual: 3-step flow → **Buy Now → Payse awareness step → Pay or switch.**

**Slide 4 — Awareness (use `03-awareness.png`)** — heading: *See it, right at checkout.*
- Brand, origin, parent company, and a community concern level (Low / Medium / High) with
  reasoning + a confidence level.

**Slide 5 — Agentic AI (built slide, no screenshot)** — heading: *It researches every brand in real time.*
- A Payse AI agent investigates the product on the fly: identify the product & brand →
  **trace the ownership tree (brand → parent → umbrella / ultimate owner)** → gather public
  filings, news & community reports → summarize a concern level and suggest an alternative.
- Visual: the agent's steps on the left; an ownership tree on the right tracing a brand up
  to its umbrella owner. Tag: "Autonomous · runs at checkout · cites its sources."

**Slide 6 — The alternative (use `04-alternative.png`)** — heading: *Don't just flag it — offer a better option.*
- A warning alone leaves people stuck. When there's a concern, Payse suggests an ethical,
  local, or Muslim-owned alternative, one tap away. *(Key differentiator — awareness →
  action, and a discovery channel for values-aligned brands.)*

**Slide 7 — Checkout (use `05-checkout.png`)** — heading: *Continue to a calm, on-brand checkout.*
- A real payment, powered by **Stripe's SDK**, with the awareness step built in.

**Slide 8 — Why it matters** — heading: *Information, then choice.*
- Payse doesn't block purchases or judge anyone. Three pillars:
  **Informs** (clear, sourced context) · **Respects** (never pressures or shames) ·
  **Empowers** (the shopper always decides).

**Slide 9 — Close**
- One big line only: *Payse — know what your money supports, before you pay.*

*(Optional extra slides if you want them: Market/audience, Business model — alternative
brands pay for placement / merchant SaaS, Roadmap.)*

---

## Screenshot manifest (`pitch-assets/screenshots/`)

| File | Page | Use on |
| --- | --- | --- |
| `01-landing.png` | Landing page | optional intro / appendix |
| `02-demo-store.png` | Storefront (6 products) | optional "where it lives" |
| `03-awareness.png` | Awareness step + concern level | **Slide 4** |
| `04-alternative.png` | Suggested alternative product | **Slide 5** |
| `05-checkout.png` | Payse-branded checkout | **Slide 6** |
| `06-intercept.png` | Browser-extension awareness screen | optional |
| `07-pitch.png` | The in-app live deck (this one) | reference only |

---

## 2-minute spoken script (speaker notes)

**Hook (0:00):** Every day, Muslims make purchases they'd think twice about — if they had
the information *in the moment*. The intention is there. But at checkout, you have no idea
what company, country, or parent organization your money supports. By the time you'd
research it, you've already paid.

**Insight (0:20):** The information exists — ownership data, community reports. The problem
is *timing*. It's never in front of you right before you pay. Payse fixes the timing.

**What it is (0:38):** Payse is a conscious checkout built on Stripe's SDK — with a
transparency step before the charge. One calm screen shows where a product comes from, who
owns it, and a simple concern level: Low, Medium, or High, with the reasoning. Behind it, an
AI agent researches each brand in real time, tracing it up to its umbrella owner.

**The alternative (1:00):** What makes Payse more than a warning label: whenever there's a
concern, it offers a **better alternative** right there — ethical, local, or Muslim-owned —
in one tap. A moment of doubt becomes a confident choice, and great brands get discovered.

**Demo (1:25):** I hit "Buy" — before payment, Payse steps in: the brand, the concern, and
a cleaner alternative. I can continue, or switch and check out with the better option.

**Why it matters / close (1:45):** Payse doesn't block purchases or judge anyone. It gives
information, offers a better path, then trusts you to choose. We turn "I wish I'd known"
into "I knew — and I had a better option." **Payse — know what your money supports, before
you pay.**
