import { ArrowRight } from "lucide-react"
import { CtaLink } from "@/components/cta-link"

export function IndustryNotListed() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="rounded-2xl border border-border bg-secondary px-6 py-10 text-center sm:px-12">
          <h2 className="text-balance font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Don&apos;t see your industry?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            We work with most local service businesses &mdash; let&apos;s talk.
          </p>
          <div className="mt-6 flex justify-center">
            <CtaLink href="/contact">
              Get in touch
              <ArrowRight className="size-4" />
            </CtaLink>
          </div>
        </div>
      </div>
    </section>
  )
}
