import Image from "next/image"
import Link from "next/link"
import { MapPin, Phone, Mail } from "lucide-react"

const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Results", href: "/#results" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
]

export function SiteFooter() {
  return (
    <footer id="about" className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="max-w-sm">
            <Image
              src="/logo-reverse.png"
              alt="Chicagoland Digital"
              width={320}
              height={96}
              className="h-12 w-auto"
            />
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/70">
              Local SEO and websites for small businesses across Chicago&apos;s
              northwest suburbs. We help you get found, get calls, and grow.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-primary-foreground/60">
              Explore
            </h3>
            <ul className="mt-4 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-primary-foreground/60">
              Get in touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-primary-foreground/80">
              <li className="flex items-center gap-2">
                <Phone className="size-4 shrink-0 text-accent" />
                <a href="tel:+16308649220" className="hover:text-primary-foreground">
                  (630) 864-9220
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-4 shrink-0 text-accent" />
                <a
                  href="mailto:tarun@chicagolandigital.com"
                  className="hover:text-primary-foreground"
                >
                  tarun@chicagolandigital.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
                <span>
                  Serving Palatine, Schaumburg, Arlington Heights &amp; the northwest
                  Chicago suburbs
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-primary-foreground/15 pt-6 text-center text-xs text-primary-foreground/60">
          &copy; {new Date().getFullYear()} Chicagoland Digital. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
