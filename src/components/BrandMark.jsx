import { Link } from 'react-router-dom'

export default function BrandMark({ to = '/', className = '', label = true }) {
  return (
    <Link to={to} className={`flex items-center gap-2.5 ${className}`}>
      <span className="grid h-8 w-8 place-items-center rounded-xl bg-sage-600 text-sm font-bold text-white">
        P
      </span>
      {label && (
        <span className="font-display text-lg font-bold tracking-tight text-ink">
          Payse
        </span>
      )}
    </Link>
  )
}
