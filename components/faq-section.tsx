"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const faqs = [
  {
    q: "How long until I see results?",
    a: "Most clients see a noticeable lift in calls and form fills within 60–90 days. Local SEO compounds over time, so the biggest gains usually land in months three through six as your rankings and reviews build momentum.",
  },
  {
    q: "Is there a contract?",
    a: "Our monthly Growth and Pro plans are month-to-month with no long-term lock-in. We earn your business every month. The one-time Starter website is a flat project fee with no recurring commitment.",
  },
  {
    q: "Do you build the website too?",
    a: "Yes. We design and build custom, mobile-first websites from scratch, and hosting is included. Whether you need a brand-new site or a rebuild of an outdated one, it's part of every plan.",
  },
  {
    q: "What towns do you serve?",
    a: "We focus on the northwest Chicago suburbs — Palatine, Schaumburg, Arlington Heights, Glenview, Niles, Northbrook, Morton Grove, and the surrounding communities. If you're a local business in the area, we can help.",
  },
  {
    q: "How is this different from a generic agency?",
    a: "We only work with local service businesses in the Chicago suburbs, so we know exactly what it takes to rank in your market. You get a real local team, transparent reporting, and no jargon — not a faceless contract and a confusing dashboard.",
  },
  {
    q: "What's the onboarding process?",
    a: "It starts with a free audit and a short strategy call. From there we map out your plan, gather your business details and assets, and get to work — most clients are fully launched within two to three weeks.",
  },
]

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="bg-secondary/40">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="text-center">
          <p className="font-heading text-sm font-bold uppercase tracking-wider text-brand-blue">
            FAQ
          </p>
          <h2 className="mt-3 text-balance font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Questions, answered
          </h2>
        </div>

        <div className="mt-12 flex flex-col gap-3">
          {faqs.map((faq, i) => {
            const isOpen = open === i
            return (
              <div
                key={faq.q}
                className="overflow-hidden rounded-xl border border-border bg-card"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-base font-bold text-foreground"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={cn(
                      "size-5 shrink-0 text-brand-blue transition-transform",
                      isOpen && "rotate-180",
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "grid transition-all duration-200",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 leading-relaxed text-muted-foreground">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
