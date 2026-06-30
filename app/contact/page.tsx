import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ContactPageHeader } from "@/components/contact-page-header"
import { ContactForm } from "@/components/contact-form"
import { ContactInfo } from "@/components/contact-info"

export const metadata: Metadata = {
  title: "Contact | Get Your Free Audit | Chicagoland Digital",
  description:
    "Get a free local search audit from Chicagoland Digital. Serving Palatine, Schaumburg, Arlington Heights and the northwest Chicago suburbs. Call (847) 555-0123.",
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <ContactPageHeader />
      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
            <ContactForm />
            <ContactInfo />
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
