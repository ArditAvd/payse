import Section, { SectionHeading } from './ui/Section'
import Button from './ui/Button'

const steps = [
  {
    n: '01',
    title: 'User clicks “Buy Now”',
    text: 'On any merchant store with Payse enabled, checkout begins as usual.',
    icon: '🛒',
  },
  {
    n: '02',
    title: 'Payse shows awareness details',
    text: 'Brand, origin, ownership, a community concern level, and the reasoning behind it.',
    icon: '🪪',
  },
  {
    n: '03',
    title: 'User chooses how to proceed',
    text: 'Continue to payment, or view a suggested alternative. The decision stays with the user.',
    icon: '✅',
  },
]

export default function DemoFlow({ onDemo }) {
  return (
    <Section id="how-it-works">
      <SectionHeading
        eyebrow="How it works"
        title="Three simple steps, before any money moves"
        subtitle="Payse adds one thoughtful moment to a familiar flow — nothing to learn, nothing to install for the shopper."
      />

      <div className="relative mt-14 grid gap-6 md:grid-cols-3">
        {/* connecting line */}
        <div className="pointer-events-none absolute left-0 right-0 top-12 hidden h-px bg-gradient-to-r from-transparent via-sage-200 to-transparent md:block" />

        {steps.map((s) => (
          <div
            key={s.n}
            className="relative rounded-3xl border border-sand-200 bg-white p-7 text-center shadow-soft"
          >
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-sage-50 text-2xl ring-1 ring-sage-100">
              {s.icon}
            </div>
            <span className="mt-4 block font-display text-xs font-bold tracking-widest text-sage-600">
              STEP {s.n}
            </span>
            <h3 className="mt-1 font-display text-lg font-bold text-ink">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <Button size="lg" onClick={onDemo}>
          Try the interactive demo
        </Button>
      </div>
    </Section>
  )
}
