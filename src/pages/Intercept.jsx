import { useEffect, useMemo, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import BrandMark from '../components/BrandMark'
import Button from '../components/ui/Button'
import ConcernBadge from '../components/ui/ConcernBadge'
import CheckoutSteps from '../components/CheckoutSteps'
import { concernLevels } from '../data/products'
import { lookupMerchant, genericMerchant } from '../data/merchants'

const APPROVED_MARKER = 'bp_ok'

// Add a marker so the extension knows this navigation was already reviewed and
// lets it through instead of intercepting again (it only checks the fragment).
function withMarker(url) {
  return `${url}#${APPROVED_MARKER}`
}

function safeHost(url) {
  try {
    return new URL(url).hostname
  } catch {
    return ''
  }
}

export default function Intercept() {
  const [params] = useSearchParams()
  const next = params.get('next') || ''
  const merchantParam = params.get('merchant') || ''
  const [forwarding, setForwarding] = useState(false)

  const merchantHost = merchantParam || safeHost(next)
  const payHost = safeHost(next) || 'the payment page'

  const data = useMemo(
    () => lookupMerchant(merchantHost) || genericMerchant(merchantHost),
    [merchantHost],
  )

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const validNext = /^https?:\/\//i.test(next)

  const handleContinue = () => {
    if (!validNext) return
    setForwarding(true)
    // Short beat so the "Redirecting…" state is visible, then hand off to Stripe.
    setTimeout(() => {
      window.location.href = withMarker(next)
    }, 900)
  }

  const level = concernLevels[data.concern] ?? concernLevels.unknown
  const favicon = merchantHost
    ? `https://www.google.com/s2/favicons?domain=${merchantHost}&sz=64`
    : ''

  // Direct visit without a payment hand-off (e.g. opened the URL manually).
  if (!validNext) {
    return (
      <div className="grid min-h-screen place-items-center bg-sand-50 px-6 pattern-grid">
        <div className="max-w-md rounded-4xl border border-sand-200 bg-white p-8 text-center shadow-card">
          <BrandMark to="/" className="justify-center" />
          <h1 className="mt-5 font-display text-2xl font-bold text-ink">
            This is the Payse awareness step
          </h1>
          <p className="mt-3 text-ink-soft">
            With the browser extension installed, this screen appears automatically
            whenever a store sends you to Stripe — so you can review before you pay.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <Button as={Link} to="/demo" size="lg">
              Try the in-app demo
            </Button>
            <Button as={Link} to="/" variant="secondary" size="lg">
              Back to home
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (forwarding) {
    return (
      <div className="grid min-h-screen place-items-center bg-sand-50 px-6 pattern-grid">
        <div className="max-w-sm rounded-4xl border border-sand-200 bg-white p-8 text-center shadow-card animate-scale-in">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-sage-100">
            <span className="block h-7 w-7 animate-spin rounded-full border-2 border-sage-300 border-t-sage-600" />
          </div>
          <h1 className="mt-5 font-display text-xl font-bold text-ink">
            Redirecting to payment…
          </h1>
          <p className="mt-2 text-sm text-ink-soft">
            Taking you to <span className="font-medium text-ink">{payHost}</span> to
            complete your purchase.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-sand-50 pattern-grid">
      <header className="border-b border-sand-200 bg-white/80 backdrop-blur-md">
        <div className="container-page flex h-16 items-center justify-between">
          <BrandMark to="/" />
          <span className="rounded-full bg-sage-100 px-3 py-1 text-xs font-semibold text-sage-700">
            Awareness step
          </span>
        </div>
      </header>

      <div className="border-b border-sand-200 bg-white/50 py-4">
        <CheckoutSteps current={1} />
      </div>

      <main className="container-page max-w-2xl py-10 sm:py-14">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
            Before you pay
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Know what your money supports
          </h1>
          <p className="mt-3 text-ink-soft">
            You’re about to be sent to{' '}
            <span className="font-semibold text-ink">{payHost}</span> to complete a
            purchase. Here’s a quick transparency check first.
          </p>
        </div>

        <div className="mt-8 rounded-4xl border border-sand-200 bg-white p-6 shadow-card sm:p-8">
          {/* Merchant */}
          <div className="flex items-center gap-4">
            <div className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-2xl bg-sand-100">
              {favicon ? (
                <img
                  src={favicon}
                  alt=""
                  className="h-8 w-8"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
              ) : (
                <span className="text-xl">🛍️</span>
              )}
            </div>
            <div className="min-w-0">
              <h2 className="truncate font-display text-lg font-bold text-ink">
                {data.name}
              </h2>
              <p className="truncate text-sm text-ink-faint">{merchantHost}</p>
            </div>
          </div>

          {/* Transparency */}
          <dl className="mt-5 divide-y divide-sand-100 rounded-2xl bg-sand-50/70 px-4">
            <div className="flex items-center justify-between py-3">
              <dt className="text-sm text-ink-faint">Produced / based in</dt>
              <dd className="text-sm font-semibold text-ink">{data.country}</dd>
            </div>
            <div className="flex items-center justify-between py-3">
              <dt className="text-sm text-ink-faint">Parent company</dt>
              <dd className="text-sm font-semibold text-ink">{data.parentCompany}</dd>
            </div>
          </dl>

          {/* Concern */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm font-medium text-ink-soft">
              Community concern level
            </span>
            <ConcernBadge level={data.concern} />
          </div>

          <p className="mt-3 leading-relaxed text-ink-soft">{data.note}</p>

          <div className={`mt-5 rounded-2xl p-4 ${level.soft}`}>
            <p className="text-xs font-semibold uppercase tracking-wider opacity-80">
              {data.concern === 'unknown' ? 'Worth checking' : 'Why this level'}
            </p>
            <ul className="mt-2 space-y-2">
              {data.reasons.map((r, i) => (
                <li key={i} className="flex gap-2 text-sm leading-relaxed text-ink-soft">
                  <span aria-hidden="true">•</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-sand-200 bg-sand-50/60 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
                Confidence
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">{data.confidence}</p>
            </div>
            <div className="rounded-2xl border border-sand-200 bg-sand-50/60 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
                Based on
              </p>
              <p className="mt-1 text-sm text-ink-soft">{data.sources.join(' · ')}</p>
            </div>
          </div>

          {data.alternative && (
            <div className="mt-5 rounded-2xl border border-sage-200 bg-sage-50/70 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-sage-700">
                Suggested alternative
              </p>
              <p className="mt-1 font-display text-sm font-bold text-ink">
                {data.alternative.name}
              </p>
              <p className="text-sm text-ink-soft">{data.alternative.note}</p>
            </div>
          )}

          {/* Actions */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" className="w-full" onClick={handleContinue}>
              Continue to Payment
            </Button>
            <Button
              size="lg"
              variant="secondary"
              className="w-full"
              onClick={() => window.history.back()}
            >
              Not now
            </Button>
          </div>

          <p className="mt-4 text-center text-[11px] leading-relaxed text-ink-faint">
            Here, Payse is acting as a companion — it doesn’t process this payment. We
            don’t see your card details; we just add a transparency step before the
            store’s own checkout. The choice is always yours.
          </p>
        </div>
      </main>
    </div>
  )
}
