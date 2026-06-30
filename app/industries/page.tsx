import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { IndustriesPageHeader } from "@/components/industries-page-header"
import { IndustriesGrid } from "@/components/industries-grid"
import { IndustryNotListed } from "@/components/industry-not-listed"
import { CtaBand } from "@/components/cta-band"

export const metadata: Metadata = {
  title: "Industries We Serve | Chicagoland Digital",
  description:
    "Local SEO and websites for plumbers, HVAC, electrical, landscaping, roofing and other local service businesses across the northwest Chicago suburbs.",
}

export default function IndustriesPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <IndustriesPageHeader />
      <IndustriesGrid />
      <IndustryNotListed />
      <CtaBand />
      <SiteFooter />
    </main>
  )
}
