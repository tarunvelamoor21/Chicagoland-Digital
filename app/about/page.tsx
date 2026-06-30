import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { AboutPageHeader } from "@/components/about-page-header"
import { FounderStory } from "@/components/founder-story"
import { WhyLocal } from "@/components/why-local"
import { CtaBand } from "@/components/cta-band"

export const metadata: Metadata = {
  title: "About | Chicagoland Digital",
  description:
    "Chicagoland Digital is run by Tarun Velamoor, a UIUC statistics and data science grad who grew up in Palatine. An engineer-built, hands-on approach to local SEO and websites for northwest suburb businesses.",
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <AboutPageHeader />
      <FounderStory />
      <WhyLocal />
      <CtaBand />
      <SiteFooter />
    </main>
  )
}
