import { ArrowRight } from "lucide-react"
import { CtaLink } from "@/components/cta-link"

export function CtaBand() {
  return (
    <section id="contact" className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-20">
        <h2 className="text-balance font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
          Ready to get more calls? Let&apos;s talk.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-pretty text-lg leading-relaxed text-primary-foreground/75">
          Get a free, no-pressure audit of your local search presence. We&apos;ll show you
          where you rank today and what it takes to get to the top.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <CtaLink href="/contact" size="lg">
            Get a free audit
            <ArrowRight className="size-4" />
          </CtaLink>
          <a
            href="tel:+16308649220"
            className="text-base font-semibold text-primary-foreground/90 underline-offset-4 hover:underline"
          >
            or call (630) 864-9220
          </a>
        </div>
      </div>
    </section>
  )
}
