import { AlertTriangle } from "lucide-react"

export function ProblemBand() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-accent/15">
          <AlertTriangle className="size-6 text-accent" />
        </div>
        <h2 className="mt-6 text-balance font-heading text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
          Your competitors show up on Google Maps. You don&apos;t.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-primary-foreground/75">
          Every day, people in your town search for exactly what you offer &mdash; and call
          the business they find first. If that&apos;s not you, it&apos;s costing you real jobs.
          Here&apos;s how we fix it.
        </p>
      </div>
    </section>
  )
}
