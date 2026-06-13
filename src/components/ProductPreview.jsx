import Section, { SectionHeading } from './ui/Section'
import Button from './ui/Button'
import AwarenessCard from './AwarenessCard'
import { demoProduct } from '../data/products'

export default function ProductPreview({ onDemo }) {
  return (
    <Section id="preview" className="bg-gradient-to-b from-white to-sand-100/60">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Product preview"
            title="This is what your shopper sees"
            subtitle="A single, focused card. Honest framing, measured language, and a clear next step — designed to inform calmly rather than alarm."
          />

          <ul className="mt-8 space-y-3 text-sm text-ink-soft">
            <Bullet>
              Wording stays measured: <em>community concern</em>, <em>reported</em>,
              <em> confidence level</em> — never absolute claims.
            </Bullet>
            <Bullet>
              Every detail is sourced from publicly available information and community
              reports.
            </Bullet>
            <Bullet>
              Two clear actions: continue to payment, or explore a better-fitting
              alternative.
            </Bullet>
          </ul>

          <div className="mt-8">
            <Button size="lg" onClick={onDemo}>
              Open it in the live demo
            </Button>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <AwarenessCard
            product={demoProduct}
            onContinue={onDemo}
            onAlternative={onDemo}
          />
        </div>
      </div>
    </Section>
  )
}

function Bullet({ children }) {
  return (
    <li className="flex gap-3">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="mt-0.5 shrink-0 text-sage-600"
      >
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8 12l2.5 2.5L16 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="leading-relaxed [&_em]:font-medium [&_em]:not-italic [&_em]:text-ink">
        {children}
      </span>
    </li>
  )
}
