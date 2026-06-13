import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import AwarenessCard from '../components/AwarenessCard'
import { demoProduct, alternativeProduct } from '../data/products'

/* ----------------------------------------------------------------------- */
/* A live, scaled embed of one of the app's real routes (browser-frame).   */
/* Only mounts the iframe when its slide is active, to keep things snappy.  */
/* ----------------------------------------------------------------------- */
function LivePage({ route, urlLabel, active }) {
  const wrapRef = useRef(null)
  const [scale, setScale] = useState(0.6)
  const W = 1280
  const H = 840
  const BAR = 40

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const measure = () => {
      const s = Math.min(el.clientWidth / W, (el.clientHeight - BAR) / H)
      setScale(s > 0 ? s : 0.6)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const src = `${window.location.origin}${window.location.pathname}#${route}`

  return (
    <div ref={wrapRef} className="grid w-full flex-1 place-items-center">
      <div
        style={{ width: W * scale }}
        className="overflow-hidden rounded-2xl shadow-card ring-1 ring-ink/10"
      >
        {/* faux browser bar (kept unscaled for crisp text) */}
        <div className="flex items-center gap-2 bg-ink px-4" style={{ height: BAR }}>
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-sage-400" />
          <span className="ml-3 truncate rounded-md bg-white/10 px-3 py-1 text-xs text-white/80">
            {urlLabel}
          </span>
        </div>
        <div style={{ height: H * scale }} className="overflow-hidden bg-white">
          {active ? (
            <iframe
              src={src}
              title={urlLabel}
              scrolling="no"
              style={{
                width: W,
                height: H,
                border: 0,
                transform: `scale(${scale})`,
                transformOrigin: 'top left',
              }}
            />
          ) : (
            <div className="h-full w-full bg-sand-50" />
          )}
        </div>
      </div>
    </div>
  )
}

function Eyebrow({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-sage-100 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-sage-700">
      {children}
    </span>
  )
}

/* ----------------------------------------------------------------------- */
/* Slides — each is a function returning JSX. `active` is passed so live    */
/* embeds know when to mount.                                               */
/* ----------------------------------------------------------------------- */
const slides = [
  // 1 — Title
  () => (
    <div className="flex flex-col items-center text-center pattern-grid">
      <span className="grid h-20 w-20 place-items-center rounded-3xl bg-sage-600 text-3xl font-bold text-white shadow-card">
        P
      </span>
      <h1 className="mt-8 font-display text-6xl font-extrabold tracking-tight text-ink sm:text-7xl">
        Payse
      </h1>
      <p className="mt-5 max-w-2xl text-balance font-display text-2xl font-semibold text-ink-soft sm:text-3xl">
        Know what your money supports — before you pay.
      </p>
      <p className="mt-6 max-w-xl text-ink-faint">
        A conscious checkout — powered by Stripe, with a transparency step built in.
      </p>
    </div>
  ),

  // 2 — Problem
  () => (
    <div className="mx-auto max-w-4xl">
      <Eyebrow>The problem</Eyebrow>
      <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        Conscious spending breaks down at checkout.
      </h2>
      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        {[
          ['🤲', 'The intention is there', 'People want to spend in line with their values.'],
          ['❓', 'But the moment is blind', 'At checkout you don’t know the company, country, or owner behind a product.'],
          ['⏱️', 'Research comes too late', 'The info exists — it’s just never in front of you when it matters.'],
        ].map(([icon, title, text]) => (
          <div key={title} className="rounded-3xl border border-sand-200 bg-white p-6 text-left shadow-soft">
            <div className="text-3xl">{icon}</div>
            <h3 className="mt-3 font-display text-lg font-bold text-ink">{title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-ink-soft">{text}</p>
          </div>
        ))}
      </div>
    </div>
  ),

  // 3 — Solution
  () => (
    <div className="mx-auto max-w-4xl text-center">
      <Eyebrow>The solution</Eyebrow>
      <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        One transparency step, exactly when it matters.
      </h2>
      <p className="mx-auto mt-5 max-w-2xl text-lg text-ink-soft">
        Payse is a full checkout built on <span className="font-semibold text-ink">Stripe’s
        SDK</span> — with a transparency step before the charge: where a product comes
        from, who owns it, and a simple concern level.
      </p>
      <div className="mt-12 flex items-center justify-center gap-3 sm:gap-5">
        {['Buy Now', 'Payse awareness step', 'Pay or switch'].map((label, i) => (
          <div key={label} className="flex items-center gap-3 sm:gap-5">
            <div
              className={`rounded-2xl border px-5 py-4 font-display font-bold ${
                i === 1
                  ? 'border-sage-300 bg-sage-600 text-white shadow-card'
                  : 'border-sand-200 bg-white text-ink shadow-soft'
              }`}
            >
              {label}
            </div>
            {i < 2 && <span className="text-2xl text-sage-500">→</span>}
          </div>
        ))}
      </div>
    </div>
  ),

  // 4 — Live awareness card
  () => (
    <div className="grid w-full max-w-5xl items-center gap-10 lg:grid-cols-2">
      <div className="text-center lg:text-left">
        <Eyebrow>Before you pay</Eyebrow>
        <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-ink">
          See it, right at checkout.
        </h2>
        <p className="mt-4 text-lg text-ink-soft">
          Brand, origin, parent company, and a community concern level —{' '}
          <span className="font-semibold text-ink">Low, Medium, or High</span> — with the
          reasoning and a confidence level. We inform, we never make absolute claims.
        </p>
      </div>
      <div className="flex justify-center">
        <AwarenessCard product={demoProduct} showActions={false} className="rotate-1" />
      </div>
    </div>
  ),

  // 5 — Agentic AI engine (traces brands + umbrella companies)
  () => (
    <div className="mx-auto w-full max-w-5xl">
      <div className="text-center">
        <Eyebrow>Powered by agentic AI</Eyebrow>
        <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          It researches every brand in real time.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-ink-soft">
          When you reach checkout, a Payse agent investigates the product on the fly —
          tracing who really owns the brand, all the way up the corporate tree.
        </p>
      </div>

      <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-2">
        {/* The agent loop */}
        <div className="rounded-3xl border border-sand-200 bg-white p-6 shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-wider text-sage-700">
            The agent, step by step
          </p>
          <ol className="mt-4 space-y-3">
            {[
              ['🔎', 'Identify the product & brand', 'from the checkout context'],
              ['🧭', 'Trace the ownership tree', 'brand → parent → umbrella owner'],
              ['📚', 'Gather public signals', 'filings, news & community reports'],
              ['⚖️', 'Summarize & recommend', 'a concern level, plus a better alternative'],
            ].map(([icon, title, sub], idx) => (
              <li key={title} className="flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sage-100 text-base">
                  {icon}
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-ink">
                    {idx + 1}. {title}
                  </p>
                  <p className="text-xs text-ink-soft">{sub}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-sand-100 px-3 py-1 text-[11px] font-medium text-ink-faint">
            Autonomous · runs at checkout · cites its sources
          </p>
        </div>

        {/* Ownership tree */}
        <div className="rounded-3xl border border-sand-200 bg-white p-6 shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-wider text-sage-700">
            Following the money, all the way up
          </p>
          <div className="mt-5 flex flex-col items-center">
            {[
              ['🛒', 'Premium Coffee Pack', 'Product', false],
              ['☕', 'ExampleBrand', 'Brand', false],
              ['🏢', 'Example Holdings', 'Parent company', false],
              ['🌐', 'Global parent group', 'Umbrella / ultimate owner', true],
            ].map(([icon, name, role, top], idx, arr) => (
              <div key={name} className="flex w-full flex-col items-center">
                <div
                  className={`flex w-full max-w-xs items-center gap-3 rounded-2xl px-4 py-3 ${
                    top ? 'bg-sage-600' : 'border border-sand-200 bg-sand-50'
                  }`}
                >
                  <span className="text-xl">{icon}</span>
                  <div className="text-left">
                    <p className={`font-display text-sm font-bold ${top ? 'text-white' : 'text-ink'}`}>
                      {name}
                    </p>
                    <p className={`text-[11px] ${top ? 'text-sage-50/80' : 'text-ink-faint'}`}>
                      {role}
                    </p>
                  </div>
                </div>
                {idx < arr.length - 1 && <span className="my-1 text-lg text-sage-400">↓</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  ),

  // 6 — The alternative (awareness -> action)
  () => (
    <div className="mx-auto w-full max-w-5xl text-center">
      <Eyebrow>Awareness → action</Eyebrow>
      <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-ink">
        Don’t just flag it — offer a better option.
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-lg text-ink-soft">
        A warning alone leaves people stuck. One tap on “See a similar option” swaps the
        original for an ethical, local, or Muslim-owned pick.
      </p>
      <div className="mt-4 flex flex-col items-center justify-center gap-2 lg:flex-row lg:items-start lg:gap-6">
        {/* BEFORE — original product, with the button you tap */}
        <div className="flex flex-col items-center">
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
            Before · tap “See a similar option”
          </span>
          <div style={{ zoom: 0.72 }}>
            <AwarenessCard product={demoProduct} onContinue={() => {}} onAlternative={() => {}} />
          </div>
        </div>

        {/* the tap */}
        <div className="flex flex-col items-center pt-10 text-sage-500">
          <span className="text-2xl">👆</span>
          <span className="text-3xl">→</span>
        </div>

        {/* AFTER — the alternative it swaps to */}
        <div className="flex flex-col items-center">
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-sage-100 px-3 py-1 text-xs font-semibold text-sage-700">
            After · a cleaner option
          </span>
          <div style={{ zoom: 0.72 }}>
            <AwarenessCard product={alternativeProduct} showActions={false} />
          </div>
        </div>
      </div>
    </div>
  ),

  // 6 — Live checkout page (real route, embedded)
  ({ active }) => (
    <div className="flex h-full w-full max-w-5xl flex-col">
      <div className="mb-5 text-center">
        <Eyebrow>One clean flow</Eyebrow>
        <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Continue to a calm, on-brand checkout.
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-ink-soft">
          A real payment, powered by{' '}
          <span className="font-semibold text-ink">Stripe’s SDK</span> — with the
          awareness step built right in.
        </p>
      </div>
      <LivePage route="/pay/premium-coffee-pack" urlLabel="payse.app — secure checkout" active={active} />
    </div>
  ),

  // 7 — Why it matters
  () => (
    <div className="mx-auto max-w-4xl text-center">
      <Eyebrow>Why it matters</Eyebrow>
      <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        Information, then choice.
      </h2>
      <p className="mx-auto mt-5 max-w-2xl text-lg text-ink-soft">
        Payse doesn’t block purchases or judge anyone. It surfaces what matters, offers a
        better path, then trusts you to decide.
      </p>
      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        {[
          ['Informs', 'Clear, sourced context at the right moment.'],
          ['Respects', 'Never pressures or shames — of you or the brand.'],
          ['Empowers', 'The shopper always makes the final call.'],
        ].map(([title, text]) => (
          <div key={title} className="rounded-3xl bg-sage-600 px-6 py-7 text-left text-white shadow-card">
            <p className="font-display text-xl font-bold">{title}</p>
            <p className="mt-2 text-sm text-sage-50/90">{text}</p>
          </div>
        ))}
      </div>
    </div>
  ),

  // 9 — Close
  () => (
    <div className="flex flex-col items-center text-center pattern-grid">
      <span className="grid h-16 w-16 place-items-center rounded-2xl bg-sage-600 text-2xl font-bold text-white shadow-card">
        P
      </span>
      <h2 className="mt-10 max-w-5xl text-balance font-display text-6xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-7xl lg:text-8xl">
        Payse — know what your money supports, before you pay.
      </h2>
    </div>
  ),
]

export default function Pitch() {
  const total = slides.length
  const [params] = useSearchParams()
  // Optional deep-link: /#/pitch?slide=5 jumps straight to a slide.
  const [i, setI] = useState(() => {
    const n = parseInt(params.get('slide'), 10)
    return Number.isFinite(n) ? Math.min(total - 1, Math.max(0, n - 1)) : 0
  })
  const rootRef = useRef(null)

  const go = useCallback(
    (dir) => setI((prev) => Math.min(total - 1, Math.max(0, prev + dir))),
    [total],
  )

  const toggleFullscreen = useCallback(() => {
    const el = rootRef.current
    if (!document.fullscreenElement) el?.requestFullscreen?.()
    else document.exitFullscreen?.()
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (['ArrowRight', ' ', 'PageDown'].includes(e.key)) {
        e.preventDefault()
        go(1)
      } else if (['ArrowLeft', 'PageUp'].includes(e.key)) {
        e.preventDefault()
        go(-1)
      } else if (e.key === 'Home') {
        setI(0)
      } else if (e.key === 'End') {
        setI(total - 1)
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, toggleFullscreen, total])

  const Slide = slides[i]

  return (
    <div ref={rootRef} className="relative h-screen w-screen overflow-hidden bg-sand-50">
      {/* Slide stage */}
      <div className="flex h-full w-full items-center justify-center px-8 pb-20 pt-12 sm:px-16">
        <div key={i} className="flex h-full w-full items-center justify-center animate-scale-in">
          <Slide active />
        </div>
      </div>

      {/* Top-right controls */}
      <div className="absolute right-5 top-5 flex items-center gap-2">
        <button
          onClick={toggleFullscreen}
          className="rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold text-ink-soft ring-1 ring-sand-200 backdrop-blur transition hover:text-ink"
          title="Toggle fullscreen (F)"
        >
          ⛶ Fullscreen
        </button>
        <Link
          to="/"
          className="rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold text-ink-soft ring-1 ring-sand-200 backdrop-blur transition hover:text-ink"
        >
          ✕ Exit
        </Link>
      </div>

      {/* Bottom nav */}
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-6 py-4 sm:px-10">
        <button
          onClick={() => go(-1)}
          disabled={i === 0}
          className="rounded-full px-4 py-2 text-sm font-semibold text-ink-soft transition hover:text-ink disabled:opacity-30"
        >
          ← Prev
        </button>

        <div className="flex items-center gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === i ? 'w-6 bg-sage-600' : 'w-2 bg-sand-300 hover:bg-sage-300'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
          <span className="ml-3 text-xs font-medium text-ink-faint">
            {i + 1} / {total}
          </span>
        </div>

        <button
          onClick={() => go(1)}
          disabled={i === total - 1}
          className="rounded-full px-4 py-2 text-sm font-semibold text-ink-soft transition hover:text-ink disabled:opacity-30"
        >
          Next →
        </button>
      </div>
    </div>
  )
}
