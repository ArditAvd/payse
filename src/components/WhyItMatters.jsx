import Section from './ui/Section'

export default function WhyItMatters() {
  return (
    <Section id="why">
      <div className="relative overflow-hidden rounded-4xl border border-sage-200 bg-sage-700 px-8 py-16 text-center sm:px-16">
        <div className="pointer-events-none absolute inset-0 opacity-[0.12] pattern-grid" />
        <div className="pointer-events-none absolute -top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-sage-400/40 blur-3xl" />

        <div className="relative mx-auto max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-sage-50">
            Why it matters
          </span>

          <h2 className="mt-6 font-display text-3xl font-bold leading-tight text-white text-balance sm:text-4xl">
            Helping Muslims align spending with values — without forcing the decision.
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-sage-50/90">
            Payse doesn’t block purchases or make moral judgments. It surfaces clear,
            publicly available information at the one moment it’s most useful, then steps
            back. It gives people what they need to choose — and trusts them to make the
            choice.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              ['Informs', 'Clear, sourced context'],
              ['Respects', 'Never pressures or shames'],
              ['Empowers', 'The user always decides'],
            ].map(([title, text]) => (
              <div
                key={title}
                className="rounded-2xl bg-white/10 px-5 py-5 text-left backdrop-blur-sm"
              >
                <p className="font-display text-base font-bold text-white">{title}</p>
                <p className="mt-1 text-sm text-sage-50/80">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
