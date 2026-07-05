import { Check } from "lucide-react"
import { CtaLink } from "@/components/cta-link"
import { cn } from "@/lib/utils"

const tiers = [
  {
    name: "Starter",
    price: "Starting at $800",
    cadence: "one-time",
    blurb: "A professional website to get your business online and looking credible.",
    features: [
      "Custom 5-page mobile-first website",
      "Contact form & click-to-call",
      "Google Business Profile setup",
      "Basic on-page SEO",
      "1 year of hosting included",
    ],
    cta: "Get a free audit",
    highlighted: false,
  },
  {
    name: "Growth",
    price: "Starting at $600",
    cadence: "per month",
    blurb: "Everything you need to climb the local rankings and keep the phone ringing.",
    features: [
      "Everything in Starter, plus:",
      "Ongoing local SEO & content",
      "Google Business Profile management",
      "Review generation & responses",
      "Monthly reporting & strategy call",
      "Priority support",
    ],
    cta: "Get a free audit",
    highlighted: true,
  },
  {
    name: "Pro",
    price: "Custom pricing",
    cadence: "",
    blurb: "A premium, high-touch version of Growth for established service businesses that want more hands-on attention.",
    features: [
      "Everything in Growth, plus:",
      "Multi-location SEO",
      "Landing pages for each service",
      "Competitor tracking & analysis",
      "Paid search management",
      "Direct access to your strategist",
    ],
    cta: "Get a free audit",
    highlighted: false,
  },
]

export function PricingTiers() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-6xl px-4 pb-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-6 lg:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={cn(
                "relative flex flex-col rounded-2xl border bg-card p-7",
                tier.highlighted
                  ? "border-accent shadow-xl lg:-mt-4 lg:mb-4 ring-1 ring-accent"
                  : "border-border",
              )}
            >
              {tier.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 font-heading text-xs font-bold uppercase tracking-wider text-accent-foreground">
                  Most Popular
                </span>
              )}
              <h3 className="font-heading text-lg font-bold uppercase tracking-wide text-brand-blue">
                {tier.name}
              </h3>
              <div className="mt-3 flex items-baseline gap-1.5">
                <span className="font-heading text-4xl font-extrabold tracking-tight text-foreground">
                  {tier.price}
                </span>
                <span className="text-sm font-medium text-muted-foreground">
                  {tier.cadence}
                </span>
              </div>
              <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                {tier.blurb}
              </p>
              <ul className="mt-6 flex flex-1 flex-col gap-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <CtaLink
                href="/contact"
                size="lg"
                variant={tier.highlighted ? "accent" : "outline"}
                className="mt-7 w-full"
              >
                {tier.cta}
              </CtaLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
