import Image from "next/image"
import { ArrowRight, Phone, MapPin } from "lucide-react"
import { CtaLink } from "@/components/cta-link"

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-background">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-24">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-semibold text-foreground/70">
            <MapPin className="size-3.5 text-accent" />
            Serving Chicago&apos;s Northwest Suburbs
          </div>

          <h1 className="mt-5 text-balance font-heading text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Websites and local visibility for small businesses in Chicago&apos;s northwest suburbs
          </h1>

          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            We design fast, modern websites and put your business on the map across the
            northwest suburbs &mdash; two services that work together to bring you more
            calls, bookings, and customers.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CtaLink href="/contact" size="lg">
              Get a free audit
              <ArrowRight className="size-4" />
            </CtaLink>
            <CtaLink href="#services" size="lg" variant="outline">
              See how it works
            </CtaLink>
          </div>

          <div className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
            <Phone className="size-4 text-brand-blue" />
            Free, no-obligation call &mdash; we&apos;ll show you exactly where you stand.
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-3xl bg-secondary/60" aria-hidden="true" />
          <Image
            src="/hero-local-search.png"
            alt="A local Google search result with a map pin over a Chicago neighborhood of small businesses"
            width={720}
            height={720}
            className="mx-auto w-full max-w-lg rounded-2xl"
            priority
          />
        </div>
      </div>
    </section>
  )
}
