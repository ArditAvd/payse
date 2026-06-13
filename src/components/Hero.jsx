import Button from './ui/Button'
import AwarenessCard from './AwarenessCard'
import { demoProduct } from '../data/products'

export default function Hero({ onDemo }) {
  return (
    <section id="top" className="relative overflow-hidden pattern-grid">
      {/* Soft glow accents */}
      <div className="pointer-events-none absolute -top-32 -right-24 h-96 w-96 rounded-full bg-sage-200/40 blur-3xl" />
      <div className="pointer-events-none absolute top-40 -left-32 h-80 w-80 rounded-full bg-sand-200/60 blur-3xl" />

      <div className="container-page relative grid items-center gap-14 py-20 lg:grid-cols-2 lg:gap-10 lg:py-28">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-sage-200 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-sage-700">
            <span className="h-1.5 w-1.5 rounded-full bg-sage-500" />
            A trust &amp; awareness layer before checkout
          </span>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-ink text-balance sm:text-5xl lg:text-6xl">
            Know what your money supports before you pay.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            Payse gives Muslim consumers a simple transparency step before
            checkout — showing where a product comes from, who owns it, and whether
            there are community concerns, before they continue to payment.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg" onClick={onDemo}>
              See Demo
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M8 5l8 7-8 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Button>
            <Button size="lg" variant="outline" as="a" href="#how-it-works">
              How It Works
            </Button>
          </div>

          <div className="mt-8 flex items-center gap-6 text-sm text-ink-faint">
            <span className="inline-flex items-center gap-2">
              <Check /> Not a payment processor
            </span>
            <span className="inline-flex items-center gap-2">
              <Check /> Information, not pressure
            </span>
          </div>
        </div>

        {/* Floating product preview */}
        <div className="relative flex justify-center lg:justify-end">
          <div className="absolute inset-0 -z-10 translate-x-6 translate-y-6 rounded-4xl bg-sage-100/60 blur-2xl" />
          <div className="animate-fade-up [animation-delay:120ms]">
            <AwarenessCard product={demoProduct} showActions={false} className="rotate-1" />
          </div>
        </div>
      </div>
    </section>
  )
}

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-sage-600">
      <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
