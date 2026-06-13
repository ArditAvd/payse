import Section, { SectionHeading } from './ui/Section'
import AwarenessCard from './AwarenessCard'
import { demoProduct } from '../data/products'

const points = [
  {
    title: 'Appears right before payment',
    text: 'Payse builds a calm transparency step into the checkout, right before the charge.',
  },
  {
    title: 'Product & brand transparency',
    text: 'Country of production, brand owner, and parent company — gathered into one clear view.',
  },
  {
    title: 'A simple concern level',
    text: 'A clear Low, Medium, or High indicator, based on community reports and public data.',
  },
  {
    title: 'Context, not accusations',
    text: 'A short explanation of why a product may have concerns, with a stated confidence level.',
  },
  {
    title: 'Better alternatives',
    text: 'When relevant, Payse suggests ethical, local, or Muslim-owned options.',
  },
  {
    title: 'The choice stays yours',
    text: 'Continue to payment or view an alternative — Payse informs, it never forces.',
  },
]

export default function Solution() {
  return (
    <Section id="solution" className="bg-white">
      <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-16">
        <div className="lg:sticky lg:top-24">
          <SectionHeading
            align="left"
            eyebrow="The solution"
            title="A transparency step, exactly when it matters"
            subtitle="One calm screen between intention and payment — giving people the information they were missing, without slowing them down."
          />
          <div className="mt-8 hidden lg:flex">
            <AwarenessCard product={demoProduct} showActions={false} />
          </div>
        </div>

        <ul className="space-y-4">
          {points.map((p, i) => (
            <li
              key={p.title}
              className="flex gap-4 rounded-3xl border border-sand-200 bg-sand-50/50 p-5 transition hover:bg-white hover:shadow-soft"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sage-600 text-sm font-bold text-white">
                {i + 1}
              </span>
              <div>
                <h3 className="font-display text-base font-bold text-ink">{p.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
