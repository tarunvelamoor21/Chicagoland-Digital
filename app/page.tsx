import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { ProblemBand } from "@/components/problem-band"
import { Services } from "@/components/services"
import { TrustBar } from "@/components/trust-bar"
import { HowItWorks } from "@/components/how-it-works"
import { CtaBand } from "@/components/cta-band"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <ProblemBand />
        <Services />
        <TrustBar />
        <HowItWorks />
        <CtaBand />
      </main>
      <SiteFooter />
    </div>
  )
}
