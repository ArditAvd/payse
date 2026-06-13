import { useNavigate, Link } from 'react-router-dom'
import BrandMark from '../components/BrandMark'
import Button from '../components/ui/Button'
import { storeProducts, formatPrice } from '../data/products'

function Stars({ rating }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs text-ink-faint">
      <span className="text-amber-500">★</span>
      <span className="font-semibold text-ink">{rating.toFixed(1)}</span>
    </span>
  )
}

function ProductCard({ product, onBuy }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-3xl border border-sand-200 bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-card">
      <div className={`relative aspect-[4/3] bg-gradient-to-br ${product.gradient}`}>
        <span className="absolute inset-0 grid place-items-center text-6xl">
          {product.emoji}
        </span>
        <span className="absolute left-3 top-3 rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-medium text-ink-soft backdrop-blur">
          {product.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-bold text-ink">{product.name}</h3>
            <p className="text-sm text-ink-faint">{product.brand}</p>
          </div>
          <Stars rating={product.rating} />
        </div>

        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{product.blurb}</p>

        <div className="mt-4 flex items-center justify-between">
          <span className="font-display text-xl font-bold text-ink">
            {formatPrice(product.price)}
          </span>
          <span className="text-xs text-ink-faint">
            {product.reviews.toLocaleString()} reviews
          </span>
        </div>

        <Button className="mt-4 w-full" onClick={() => onBuy(product.id)}>
          Buy Now
        </Button>
      </div>
    </div>
  )
}

export default function DemoStore() {
  const navigate = useNavigate()
  const buy = (id) => navigate(`/awareness/${id}`)

  return (
    <div className="min-h-screen bg-sand-50">
      {/* Store top bar */}
      <header className="sticky top-0 z-30 border-b border-sand-200 bg-white/80 backdrop-blur-md">
        <div className="container-page flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-ink text-sm font-bold text-white">
              S
            </span>
            <span className="font-display text-lg font-bold text-ink">ExampleShop</span>
          </div>
          <Link
            to="/"
            className="text-sm font-medium text-ink-soft transition hover:text-ink"
          >
            ← Back to Payse
          </Link>
        </div>
      </header>

      {/* Protected-by banner */}
      <div className="border-b border-sage-200 bg-sage-50">
        <div className="container-page flex flex-wrap items-center justify-center gap-x-2 gap-y-1 py-2.5 text-center text-sm text-sage-800">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <BrandMark to="/" label={false} className="scale-90" />
            Checkout protected by Payse
          </span>
          <span className="text-sage-700">
            — you’ll see a transparency step before any payment.
          </span>
        </div>
      </div>

      <main className="container-page py-12">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink">
            Today’s picks
          </h1>
          <p className="mt-2 text-ink-soft">
            Pick any product and tap <span className="font-semibold text-ink">Buy Now</span> —
            Payse steps in before checkout.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {storeProducts.map((p) => (
            <ProductCard key={p.id} product={p} onBuy={buy} />
          ))}
        </div>
      </main>
    </div>
  )
}
