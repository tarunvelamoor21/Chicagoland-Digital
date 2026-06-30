import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ServicesPageHeader } from "@/components/services-page-header"
import { PricingTiers } from "@/components/pricing-tiers"
import { FeatureComparison } from "@/components/feature-comparison"
import { FaqSection } from "@/components/faq-section"
import { CtaBand } from "@/components/cta-band"

export const metadata: Metadata = {
  title: "Services & Pricing | Chicagoland Digital",
  description:
    "Simple, flat-rate website and local SEO plans for small businesses in Palatine, Schaumburg, Arlington Heights and the northwest Chicago suburbs. Compare Starter, Growth, and Pro.",
}

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <ServicesPageHeader />
      <PricingTiers />
      <FeatureComparison />
      <FaqSection />
      <CtaBand />
      <SiteFooter />
    </main>
  )
}
