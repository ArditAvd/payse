export default function Footer() {
  return (
    <footer className="border-t border-sand-200 bg-sand-50">
      <div className="container-page py-12">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-sage-600 text-sm font-bold text-white">
                P
              </span>
              <span className="font-display text-lg font-bold text-ink">Payse</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              A conscious checkout, powered by Stripe. Know what your money supports
              before you pay.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm">
            <a href="#problem" className="text-ink-soft transition hover:text-ink">Problem</a>
            <a href="#solution" className="text-ink-soft transition hover:text-ink">Solution</a>
            <a href="#how-it-works" className="text-ink-soft transition hover:text-ink">How it works</a>
            <a href="#features" className="text-ink-soft transition hover:text-ink">Features</a>
            <a href="#preview" className="text-ink-soft transition hover:text-ink">Preview</a>
            <a href="#why" className="text-ink-soft transition hover:text-ink">Why it matters</a>
          </div>
        </div>

        <div className="mt-10 border-t border-sand-200 pt-6">
          <p className="text-xs leading-relaxed text-ink-faint">
            Payse is a hackathon demo. Payments are handled by Stripe’s SDK in test
            mode, so no real card is charged. Information shown is illustrative, based on
            publicly available data and community reports, and presented with a
            confidence level rather than as an absolute claim.
          </p>
          <p className="mt-3 text-xs text-ink-faint">
            © {new Date().getFullYear()} Payse. Built for conscious, intentional spending.
          </p>
        </div>
      </div>
    </footer>
  )
}
