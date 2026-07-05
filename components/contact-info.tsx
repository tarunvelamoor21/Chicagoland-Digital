import { MapPin, Phone, Mail } from "lucide-react"

export function ContactInfo() {
  return (
    <div className="flex flex-col gap-6">
      {/* NAP block — name, address, phone for local SEO */}
      <div className="rounded-2xl border border-border bg-secondary p-6 sm:p-8">
        <h2 className="font-heading text-lg font-bold text-foreground">
          Chicagoland Digital
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">SEO &amp; Websites</p>

        <ul className="mt-5 space-y-4 text-foreground">
          <li className="flex items-center gap-3">
            <Phone className="size-5 shrink-0 text-accent-foreground" />
            <a href="tel:+16308649220" className="font-medium hover:text-brand-blue">
              (630) 864-9220
            </a>
          </li>
          <li className="flex items-center gap-3">
            <Mail className="size-5 shrink-0 text-accent-foreground" />
            <a
              href="mailto:tarun@chicagolandigital.com"
              className="font-medium hover:text-brand-blue"
            >
              tarun@chicagolandigital.com
            </a>
          </li>
        </ul>

        <div className="mt-6 border-t border-border pt-5">
          <div className="flex items-center gap-2">
            <MapPin className="size-4 shrink-0 text-accent-foreground" />
            <p className="text-sm font-semibold text-foreground">Service area</p>
          </div>
          <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
            Palatine, Schaumburg, Arlington Heights, Glenview, Niles, Northbrook,
            Morton Grove, and the surrounding northwest Chicago suburbs.
          </p>
        </div>
      </div>
    </div>
  )
}
