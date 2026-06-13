const steps = ['Cart', 'Awareness', 'Payment', 'Done']

// current: 0-based index of the active step
export default function CheckoutSteps({ current = 0 }) {
  return (
    <ol className="flex items-center justify-center gap-2 text-xs font-medium sm:gap-3">
      {steps.map((label, i) => {
        const done = i < current
        const active = i === current
        return (
          <li key={label} className="flex items-center gap-2 sm:gap-3">
            <span className="flex items-center gap-2">
              <span
                className={`grid h-6 w-6 place-items-center rounded-full text-[11px] font-bold transition ${
                  done
                    ? 'bg-sage-600 text-white'
                    : active
                      ? 'bg-sage-100 text-sage-700 ring-2 ring-sage-500'
                      : 'bg-sand-200 text-ink-faint'
                }`}
              >
                {done ? '✓' : i + 1}
              </span>
              <span
                className={`hidden sm:inline ${
                  active ? 'text-ink' : 'text-ink-faint'
                }`}
              >
                {label}
              </span>
            </span>
            {i < steps.length - 1 && (
              <span
                className={`h-px w-5 sm:w-8 ${done ? 'bg-sage-400' : 'bg-sand-200'}`}
              />
            )}
          </li>
        )
      })}
    </ol>
  )
}
