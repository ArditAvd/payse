import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import BrandMark from '../components/BrandMark'
import Button from '../components/ui/Button'
import CheckoutSteps from '../components/CheckoutSteps'
import { getProduct, formatPrice } from '../data/products'

// ---- input formatters ---------------------------------------------------
const formatCard = (v) =>
  v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()

const formatExpiry = (v) => {
  const d = v.replace(/\D/g, '').slice(0, 4)
  return d.length >= 3 ? `${d.slice(0, 2)}/${d.slice(2)}` : d
}

const cardBrand = (num) => {
  const n = num.replace(/\s/g, '')
  if (/^4/.test(n)) return 'Visa'
  if (/^5[1-5]/.test(n)) return 'Mastercard'
  if (/^3[47]/.test(n)) return 'Amex'
  return null
}

const inputCls =
  'w-full rounded-xl border border-sand-200 bg-white px-3.5 py-2.5 text-sm text-ink shadow-sm outline-none transition placeholder:text-ink-faint/60 focus:border-sage-400 focus:ring-2 focus:ring-sage-400/30'

function Field({ label, children }) {
  return (
    <label className="block w-full">
      <span className="mb-1.5 block text-xs font-semibold text-ink-soft">{label}</span>
      {children}
    </label>
  )
}

export default function Checkout() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = getProduct(id)

  const [email, setEmail] = useState('')
  const [card, setCard] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvc, setCvc] = useState('')
  const [name, setName] = useState('')
  const [country, setCountry] = useState('US')
  const [status, setStatus] = useState('idle') // idle | processing
  const [error, setError] = useState('')

  useEffect(() => window.scrollTo(0, 0), [])

  const brand = useMemo(() => cardBrand(card), [card])
  const total = product ? product.price : 0
  const tax = useMemo(() => Math.round(total * 0.07 * 100) / 100, [total])
  const grand = Math.round((total + tax) * 100) / 100

  if (!product) {
    return (
      <div className="grid min-h-screen place-items-center bg-sand-50 px-6 text-center">
        <div>
          <p className="font-display text-xl font-bold text-ink">Product not found</p>
          <Button as={Link} to="/demo" className="mt-4">
            Back to store
          </Button>
        </div>
      </div>
    )
  }

  const autofill = () => {
    setEmail((e) => e || 'shopper@example.com')
    setCard('4242 4242 4242 4242')
    setExpiry('12/28')
    setCvc('123')
    setName((n) => n || 'A. Shopper')
    setError('')
  }

  const submit = (e) => {
    e.preventDefault()
    const digits = card.replace(/\s/g, '')
    if (!email.includes('@')) return setError('Enter a valid email address.')
    if (digits.length < 15) return setError('Enter a valid card number (try 4242 4242 4242 4242).')
    if (expiry.length < 5) return setError('Enter a valid expiry date.')
    if (cvc.length < 3) return setError('Enter your card’s security code.')
    if (!name.trim()) return setError('Enter the name on the card.')

    setError('')
    setStatus('processing')

    // Simulate the payment round-trip, then complete the order.
    const orderId = `ps_${Math.floor(Date.now()).toString(36)}`.toUpperCase()
    setTimeout(() => {
      navigate('/success', {
        replace: true,
        state: {
          orderId,
          productId: product.id,
          email,
          last4: digits.slice(-4),
          brand: brand || 'Card',
          amount: grand,
        },
      })
    }, 1900)
  }

  return (
    <div className="min-h-screen bg-sand-50 pattern-grid">
      {/* Top bar */}
      <header className="border-b border-sand-200 bg-white/80 backdrop-blur-md">
        <div className="container-page flex h-16 items-center justify-between">
          <BrandMark to="/" />
          <Link
            to={`/awareness/${product.id}`}
            className="text-sm font-medium text-ink-soft transition hover:text-ink"
          >
            ← Back
          </Link>
        </div>
      </header>

      <div className="border-b border-sand-200 bg-white/50 py-4">
        <CheckoutSteps current={2} />
      </div>

      <main className="container-page max-w-5xl py-10 sm:py-14">
        <div className="grid gap-6 lg:grid-cols-5">
          {/* LEFT — order summary */}
          <aside className="lg:col-span-2">
            <div className="rounded-4xl border border-sand-200 bg-white p-6 shadow-soft sm:p-7 lg:sticky lg:top-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
                Paying ExampleShop
              </p>
              <p className="mt-1 font-display text-4xl font-bold text-ink">
                {formatPrice(grand)}
              </p>

              <div className="mt-6 flex items-center gap-4">
                <div
                  className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${product.gradient} text-3xl`}
                >
                  {product.emoji}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-ink">{product.name}</p>
                  <p className="text-xs text-ink-faint">{product.brand} · Qty 1</p>
                </div>
                <p className="text-sm font-semibold text-ink">{formatPrice(total)}</p>
              </div>

              <dl className="mt-6 space-y-2 border-t border-sand-100 pt-5 text-sm">
                <div className="flex justify-between text-ink-soft">
                  <dt>Subtotal</dt>
                  <dd>{formatPrice(total)}</dd>
                </div>
                <div className="flex justify-between text-ink-soft">
                  <dt>Tax (7%)</dt>
                  <dd>{formatPrice(tax)}</dd>
                </div>
                <div className="flex justify-between border-t border-sand-100 pt-2 font-semibold text-ink">
                  <dt>Total due</dt>
                  <dd>{formatPrice(grand)}</dd>
                </div>
              </dl>

              <div className="mt-6 rounded-2xl border border-sage-200 bg-sage-50 p-3 text-xs text-sage-800">
                <span className="font-semibold">✓ Reviewed with Payse.</span> You chose to
                continue after seeing the awareness step.
              </div>
            </div>
          </aside>

          {/* RIGHT — payment form */}
          <div className="lg:col-span-3">
            <div className="rounded-4xl border border-sand-200 bg-white p-6 shadow-soft sm:p-8">
              <h1 className="font-display text-xl font-bold text-ink">Payment details</h1>
              <p className="mt-1 text-sm text-ink-soft">
                Complete your purchase securely with Payse.
              </p>

              <form onSubmit={submit} className="mt-6">
                <Field label="Email">
                  <input
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={inputCls}
                    disabled={status === 'processing'}
                  />
                </Field>

                <div className="mt-5">
                  <span className="mb-1.5 block text-xs font-semibold text-ink-soft">
                    Card information
                  </span>
                  <div className="overflow-hidden rounded-xl border border-sand-200 shadow-sm focus-within:border-sage-400 focus-within:ring-2 focus-within:ring-sage-400/30">
                    <div className="relative">
                      <input
                        inputMode="numeric"
                        value={card}
                        onChange={(e) => setCard(formatCard(e.target.value))}
                        placeholder="1234 1234 1234 1234"
                        className="w-full border-0 px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-ink-faint/60"
                        disabled={status === 'processing'}
                      />
                      <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-ink-faint">
                        {brand || 'Card'}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 border-t border-sand-200">
                      <input
                        inputMode="numeric"
                        value={expiry}
                        onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                        placeholder="MM / YY"
                        className="border-0 border-r border-sand-200 px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-ink-faint/60"
                        disabled={status === 'processing'}
                      />
                      <input
                        inputMode="numeric"
                        value={cvc}
                        onChange={(e) => setCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
                        placeholder="CVC"
                        className="border-0 px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-ink-faint/60"
                        disabled={status === 'processing'}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-5">
                  <Field label="Name on card">
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className={inputCls}
                      disabled={status === 'processing'}
                    />
                  </Field>
                </div>

                <div className="mt-5">
                  <Field label="Country or region">
                    <select
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className={inputCls}
                      disabled={status === 'processing'}
                    >
                      <option value="US">United States</option>
                      <option value="GB">United Kingdom</option>
                      <option value="DE">Germany</option>
                      <option value="TR">Türkiye</option>
                      <option value="SA">Saudi Arabia</option>
                      <option value="AE">United Arab Emirates</option>
                    </select>
                  </Field>
                </div>

                {error && (
                  <p className="mt-4 rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700">
                    {error}
                  </p>
                )}

                <Button
                  size="lg"
                  className="mt-6 w-full"
                  disabled={status === 'processing'}
                >
                  {status === 'processing' ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      Processing…
                    </>
                  ) : (
                    <>Pay {formatPrice(grand)}</>
                  )}
                </Button>

                <button
                  type="button"
                  onClick={autofill}
                  disabled={status === 'processing'}
                  className="mt-3 w-full text-center text-xs font-medium text-ink-faint transition hover:text-ink-soft"
                >
                  Demo: autofill test card (4242 4242 4242 4242)
                </button>

                <div className="mt-6 flex items-center justify-center gap-1.5 text-xs text-ink-faint">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="4" y="10" width="16" height="11" rx="2" stroke="currentColor" strokeWidth="1.6" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                  Secured checkout, powered by
                  <span className="font-bold text-sage-700">Payse</span>
                </div>
                <p className="mt-2 text-center text-[11px] text-ink-faint">
                  This is a mock checkout for the Payse demo. No real card is charged.
                </p>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
