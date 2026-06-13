import Section, { SectionHeading } from './ui/Section'

const features = [
  {
    title: 'Product Transparency',
    text: 'Shows country of production, brand owner, and parent company in one clear view.',
    icon: (
      <path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    ),
  },
  {
    title: 'Community Concern Level',
    text: 'A simple Low / Medium / High indicator drawn from community reports and public data.',
    icon: (
      <path d="M12 3 3 20h18L12 3Zm0 6v5m0 3h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: 'Alternative Suggestions',
    text: 'Recommends ethical, local, or Muslim-owned alternatives when they’re relevant.',
    icon: (
      <path d="M4 17l5-5-5-5m7 10h9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: 'Stripe-powered Payments',
    text: 'Once you continue, payment is taken securely through Stripe’s SDK — Payse never touches raw card data.',
    icon: (
      <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: 'Merchant Friendly',
    text: 'Merchants can add products and checkout links — no heavy integration required.',
    icon: (
      <path d="M4 7h16v12H4V7Zm3 0V5h10v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: 'Community Data',
    text: 'Concerns can be reported and reviewed, each carrying its own confidence level.',
    icon: (
      <path d="M7 20a5 5 0 0 1 10 0M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
]

export default function Features() {
  return (
    <Section id="features" className="bg-white">
      <SectionHeading
        eyebrow="Features"
        title="Everything Payse brings together"
        subtitle="Built to be light for merchants, clear for shoppers, and honest by design."
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.title}
            className="group rounded-3xl border border-sand-200 bg-sand-50/40 p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-card"
          >
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-sage-600 text-white transition group-hover:bg-sage-700">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                {f.icon}
              </svg>
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-ink">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{f.text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
