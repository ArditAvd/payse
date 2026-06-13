import { useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import BrandMark from '../components/BrandMark'
import Button from '../components/ui/Button'
import ConcernBadge from '../components/ui/ConcernBadge'
import CheckoutSteps from '../components/CheckoutSteps'
import { getProduct, getAlternative, formatPrice, concernLevels } from '../data/products'

function DetailRow({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <dt className="text-sm text-ink-faint">{label}</dt>
      <dd className="text-right text-sm font-semibold text-ink">{value}</dd>
    </div>
  )
}

export default function Awareness() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = getProduct(id)
  const alternative = getAlternative(product)
  const isAlternative = product && !product.inStore

  // Scroll to top on each product change so the awareness step feels fresh.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (!product) {
    return (
      <div className="grid min-h-screen place-items-center bg-sand-50 px-6 text-center">
        <div>
          <p className="font-display text-xl font-bold text-ink">Product not found</p>
          <Button className="mt-4" as={Link} to="/demo">
            Back to store
          </Button>
        </div>
      </div>
    )
  }

  const level = concernLevels[product.concern]

  return (
    <div className="min-h-screen bg-sand-50 pattern-grid">
      {/* Top bar */}
      <header className="border-b border-sand-200 bg-white/80 backdrop-blur-md">
        <div className="container-page flex h-16 items-center justify-between">
          <BrandMark to="/" />
          <Link
            to="/demo"
            className="text-sm font-medium text-ink-soft transition hover:text-ink"
          >
            ✕ Cancel
          </Link>
        </div>
      </header>

      <div className="border-b border-sand-200 bg-white/50 py-4">
        <CheckoutSteps current={1} />
      </div>

      <main className="container-page max-w-5xl py-10 sm:py-14">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          {isAlternative && (
            <span className="mb-3 inline-block rounded-full bg-sage-100 px-3 py-1 text-xs font-semibold text-sage-700">
              Suggested alternative
            </span>
          )}
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
            Before you pay
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Know what your money supports
          </h1>
          <p className="mt-3 text-ink-soft">
            Here’s what we found about this product, based on publicly available
            information and community reports.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          {/* Left: product + transparency */}
          <div className="lg:col-span-2">
            <div className="rounded-4xl border border-sand-200 bg-white p-6 shadow-soft">
              <div
                className={`grid aspect-[4/3] place-items-center rounded-3xl bg-gradient-to-br ${product.gradient} text-6xl`}
              >
                {product.emoji}
              </div>
              <h2 className="mt-5 font-display text-xl font-bold text-ink">
                {product.name}
              </h2>
              <p className="text-sm text-ink-soft">{product.brand}</p>
              <p className="mt-1 font-display text-2xl font-bold text-ink">
                {formatPrice(product.price)}
              </p>

              <dl className="mt-4 divide-y divide-sand-100 rounded-2xl bg-sand-50/70 px-4">
                <DetailRow label="Brand" value={product.brand} />
                <DetailRow label="Produced in" value={product.producedIn} />
                <DetailRow label="Parent company" value={product.parentCompany} />
                <DetailRow label="Headquarters" value={product.headquarters} />
                <DetailRow label="Founded" value={product.founded} />
              </dl>
            </div>
          </div>

          {/* Right: concern assessment + actions */}
          <div className="lg:col-span-3">
            <div className="rounded-4xl border border-sand-200 bg-white p-6 shadow-soft sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm font-medium text-ink-soft">
                  Community concern level
                </span>
                <ConcernBadge level={product.concern} />
              </div>

              <p className="mt-4 leading-relaxed text-ink-soft">{product.note}</p>

              {/* Reasons */}
              <div className={`mt-5 rounded-2xl p-4 ${level.soft}`}>
                <p className="text-xs font-semibold uppercase tracking-wider opacity-80">
                  Why this level
                </p>
                <ul className="mt-2 space-y-2">
                  {product.reasons.map((r, i) => (
                    <li key={i} className="flex gap-2 text-sm leading-relaxed">
                      <span aria-hidden="true">•</span>
                      <span className="text-ink-soft">{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Confidence + sources */}
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-sand-200 bg-sand-50/60 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
                    Confidence
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-sage-600">
                      <path d="M12 2 4 5v6c0 5 3.4 8.5 8 11 4.6-2.5 8-6 8-11V5l-8-3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                    </svg>
                    {product.confidence}
                  </p>
                </div>
                <div className="rounded-2xl border border-sand-200 bg-sand-50/60 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
                    Based on
                  </p>
                  <p className="mt-1 text-sm text-ink-soft">
                    {product.sources.join(' · ')}
                  </p>
                </div>
              </div>

              {/* Suggested alternative */}
              {alternative && (
                <div className="mt-5 rounded-2xl border border-sage-200 bg-sage-50/70 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-sage-700">
                    Suggested alternative
                  </p>
                  <div className="mt-2 flex items-center gap-4">
                    <div
                      className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${alternative.gradient} text-2xl`}
                    >
                      {alternative.emoji}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-sm font-bold text-ink">
                        {alternative.name}
                      </p>
                      <p className="text-xs text-ink-soft">
                        {alternative.brand} · {formatPrice(alternative.price)} ·{' '}
                        <span className="text-sage-700">Low concern</span>
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button
                  size="lg"
                  className="w-full"
                  onClick={() => navigate(`/pay/${product.id}`)}
                >
                  Continue to Payment
                </Button>
                {alternative ? (
                  <Button
                    size="lg"
                    variant="secondary"
                    className="w-full"
                    onClick={() => navigate(`/awareness/${alternative.id}`)}
                  >
                    View Alternative
                  </Button>
                ) : (
                  isAlternative && (
                    <Button
                      size="lg"
                      variant="secondary"
                      className="w-full"
                      onClick={() => navigate(-1)}
                    >
                      Back
                    </Button>
                  )
                )}
              </div>

              <p className="mt-4 text-center text-[11px] leading-relaxed text-ink-faint">
                Payse is a conscious checkout, powered by Stripe. This step informs your
                decision — the choice is always yours.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
