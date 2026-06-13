import Button from './ui/Button'
import ConcernBadge from './ui/ConcernBadge'
import { formatPrice } from '../data/products'

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2.5">
      <dt className="text-sm text-ink-faint">{label}</dt>
      <dd className="text-sm font-semibold text-ink text-right">{value}</dd>
    </div>
  )
}

/**
 * The Payse awareness card — the transparency step shown before checkout.
 * Reused on the landing page preview and inside the interactive demo.
 */
export default function AwarenessCard({
  product,
  onContinue,
  onAlternative,
  showActions = true,
  className = '',
}) {
  if (!product) return null

  return (
    <div
      className={`relative w-full max-w-md overflow-hidden rounded-4xl border border-sand-200 bg-white shadow-card ${className}`}
    >
      {/* Brand bar */}
      <div className="flex items-center justify-between border-b border-sand-100 bg-sand-50/60 px-6 py-4">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-sage-600 text-xs font-bold text-white">
            P
          </span>
          <span className="font-display text-sm font-bold text-ink">Payse</span>
        </div>
        <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-ink-faint ring-1 ring-sand-200">
          Awareness step
        </span>
      </div>

      <div className="px-6 pb-6 pt-5">
        {product.badge && (
          <span className="mb-3 inline-block rounded-full bg-sage-100 px-3 py-1 text-xs font-semibold text-sage-700">
            {product.badge}
          </span>
        )}

        <p className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
          Before you pay
        </p>
        <h3 className="mt-1 font-display text-xl font-bold text-ink">
          {product.name}
        </h3>
        <p className="text-sm text-ink-soft">
          {product.brand} · {formatPrice(product.price)}
        </p>

        {/* Transparency details */}
        <dl className="mt-4 divide-y divide-sand-100 rounded-2xl bg-sand-50/70 px-4 py-1">
          <Row label="Brand" value={product.brand} />
          <Row label="Produced in" value={product.producedIn} />
          <Row label="Parent company" value={product.parentCompany} />
        </dl>

        {/* Concern level */}
        <div className="mt-5 flex items-center justify-between">
          <span className="text-sm font-medium text-ink-soft">Community concern</span>
          <ConcernBadge level={product.concern} />
        </div>

        <p className="mt-3 text-sm leading-relaxed text-ink-soft">{product.note}</p>

        <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-ink-faint">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 2 4 5v6c0 5 3.4 8.5 8 11 4.6-2.5 8-6 8-11V5l-8-3Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
          Confidence: <span className="font-medium text-ink-soft">{product.confidence}</span>
        </div>

        {showActions && (
          <div className="mt-6 flex flex-col gap-2.5">
            <Button size="md" className="w-full" onClick={onContinue}>
              Continue to Payment
            </Button>
            {onAlternative && (
              <Button
                variant="secondary"
                size="md"
                className="w-full"
                onClick={onAlternative}
              >
                View Alternative
              </Button>
            )}
          </div>
        )}

        <p className="mt-4 text-center text-[11px] leading-relaxed text-ink-faint">
          Payse is a conscious checkout, powered by Stripe. The transparency above is
          based on publicly available data and community reports.
        </p>
      </div>
    </div>
  )
}
