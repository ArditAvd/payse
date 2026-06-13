import Section, { SectionHeading } from './ui/Section'

const problems = [
  {
    icon: '🤲',
    title: 'The intention is there',
    text: 'Many Muslims want to spend consciously and align their purchases with their values.',
  },
  {
    icon: '❓',
    title: 'But the moment is blind',
    text: 'At checkout, users often don’t know what company, country, or organization their money may support.',
  },
  {
    icon: '🔎',
    title: 'Research comes too late',
    text: 'Boycott lists and research tools exist, but they’re not available at the actual moment of payment.',
  },
  {
    icon: '⏱️',
    title: 'The need is simple',
    text: 'People need clear, understandable information right before they pay — not a deep-dive afterwards.',
  },
]

export default function Problem() {
  return (
    <Section id="problem">
      <SectionHeading
        eyebrow="The problem"
        title="Conscious spending breaks down at the checkout"
        subtitle="The intention to spend mindfully is common. The information needed to act on it usually isn’t there when it matters most."
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {problems.map((p) => (
          <div
            key={p.title}
            className="rounded-3xl border border-sand-200 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-card"
          >
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-sand-100 text-2xl">
              {p.icon}
            </div>
            <h3 className="mt-4 font-display text-base font-bold text-ink">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
