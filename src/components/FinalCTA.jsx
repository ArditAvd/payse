import Section from './ui/Section'
import Button from './ui/Button'

export default function FinalCTA({ onDemo }) {
  return (
    <Section id="cta" className="bg-white">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink text-balance sm:text-4xl">
          Make every payment more intentional.
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          See the awareness step in action — from “Buy Now” to a confident, informed
          decision.
        </p>
        <div className="mt-8 flex justify-center">
          <Button size="lg" onClick={onDemo}>
            Try the Demo
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M8 5l8 7-8 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Button>
        </div>
        <p className="mt-5 text-sm text-ink-faint">
          No sign-up needed · Payse is an awareness layer, not a payment processor.
        </p>
      </div>
    </Section>
  )
}
