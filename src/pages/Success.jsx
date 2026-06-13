import { useEffect } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import BrandMark from '../components/BrandMark'
import Button from '../components/ui/Button'
import CheckoutSteps from '../components/CheckoutSteps'
import { getProduct, formatPrice } from '../data/products'

export default function Success() {
  const { state } = useLocation()
  const navigate = useNavigate()

  // If someone lands here directly without an order, send them to the store.
  useEffect(() => {
    if (!state?.orderId) navigate('/demo', { replace: true })
  }, [state, navigate])

  if (!state?.orderId) return null

  const product = getProduct(state.productId)

  return (
    <div className="min-h-screen bg-sand-50 pattern-grid">
      <header className="border-b border-sand-200 bg-white/80 backdrop-blur-md">
        <div className="container-page flex h-16 items-center justify-between">
          <BrandMark to="/" />
          <Link to="/demo" className="text-sm font-medium text-ink-soft transition hover:text-ink">
            Back to store
          </Link>
        </div>
      </header>

      <div className="border-b border-sand-200 bg-white/50 py-4">
        <CheckoutSteps current={3} />
      </div>

      <main className="container-page max-w-xl py-14">
        <div className="overflow-hidden rounded-4xl border border-sand-200 bg-white shadow-card">
          {/* success banner */}
          <div className="bg-sage-600 px-8 py-10 text-center text-white">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-white/15 animate-scale-in">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h1 className="mt-5 font-display text-2xl font-bold">Payment successful</h1>
            <p className="mt-1 text-sm text-sage-50/90">
              {formatPrice(state.amount)} paid to ExampleShop
            </p>
          </div>

          <div className="p-8">
            {/* receipt rows */}
            <dl className="divide-y divide-sand-100 text-sm">
              <Row label="Order ID" value={state.orderId} mono />
              {product && <Row label="Product" value={`${product.name} · ${product.brand}`} />}
              <Row label="Amount" value={formatPrice(state.amount)} />
              <Row label="Payment method" value={`${state.brand} •••• ${state.last4}`} />
              <Row label="Receipt sent to" value={state.email} />
            </dl>

            {/* Payse note */}
            <div className="mt-6 rounded-2xl border border-sage-200 bg-sage-50 p-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-sage-800">
                <BrandMark to="/" label={false} className="scale-90" />
                You made an informed choice
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-sage-800/80">
                You saw the transparency step before paying. Payse doesn’t decide for
                you — it just makes sure you had the information first.
              </p>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" className="w-full" as={Link} to="/demo">
                Continue shopping
              </Button>
              <Button size="lg" variant="secondary" className="w-full" as={Link} to="/">
                Back to home
              </Button>
            </div>

            <p className="mt-5 text-center text-[11px] text-ink-faint">
              This is a mock receipt for the Payse demo. No real payment was processed.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}

function Row({ label, value, mono }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <dt className="text-ink-faint">{label}</dt>
      <dd className={`text-right font-semibold text-ink ${mono ? 'font-mono text-xs' : ''}`}>
        {value}
      </dd>
    </div>
  )
}
