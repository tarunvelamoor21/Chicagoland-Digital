const steps = [
  {
    number: "1",
    title: "Audit",
    description:
      "We review your Google presence and show you exactly where you're losing customers.",
  },
  {
    number: "2",
    title: "Build",
    description:
      "We fix your website and listings and put a clear plan to rank in your towns in motion.",
  },
  {
    number: "3",
    title: "Grow",
    description:
      "You climb the local rankings, get more calls, and we keep optimizing month over month.",
  },
]

export function HowItWorks() {
  return (
    <section id="results" className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-sm font-bold uppercase tracking-wider text-brand-blue">
            How it works
          </p>
          <h2 className="mt-3 text-balance font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            A simple path to more local customers
          </h2>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.number} className="relative text-center md:text-left">
              <span className="inline-flex size-14 items-center justify-center rounded-full bg-primary font-heading text-2xl font-extrabold text-primary-foreground">
                {step.number}
              </span>
              <h3 className="mt-5 font-heading text-xl font-bold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
