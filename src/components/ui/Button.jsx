const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-400 focus-visible:ring-offset-2 focus-visible:ring-offset-sand-50 disabled:opacity-50'

const variants = {
  primary:
    'bg-sage-600 text-white shadow-soft hover:bg-sage-700 hover:-translate-y-0.5 active:translate-y-0',
  secondary:
    'bg-white text-ink ring-1 ring-sage-200 hover:ring-sage-300 hover:bg-sage-50',
  ghost: 'text-sage-700 hover:bg-sage-50',
  outline:
    'bg-transparent text-ink ring-1 ring-ink/15 hover:ring-ink/30 hover:bg-white/60',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
}

export default function Button({
  as = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  const Tag = as
  return (
    <Tag
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}
