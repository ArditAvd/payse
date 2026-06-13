import { concernLevels } from '../../data/products'

export default function ConcernBadge({ level = 'medium', showLabel = true }) {
  const meta = concernLevels[level] ?? concernLevels.medium
  const label =
    level === 'unknown'
      ? 'No community data'
      : showLabel
        ? `${meta.label} concern`
        : meta.label
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ring-1 ${meta.chip}`}
    >
      <span className={`h-2 w-2 rounded-full ${meta.dot}`} />
      {label}
    </span>
  )
}
