import { Search, Globe, MapPin } from "lucide-react"

const services = [
  {
    icon: Globe,
    title: "Website Build",
    description:
      "Custom, mobile-first websites designed to load fast, look professional, and turn visitors into booked jobs and phone calls. Built and hosted for you, start to finish.",
  },
  {
    icon: Search,
    title: "Local SEO",
    description:
      "We get your business ranking for the searches your neighbors are actually typing, so you show up when nearby customers are ready to buy and become their first call.",
  },
  {
    icon: MapPin,
    title: "Google Business Profile",
    description:
      "Ongoing setup, optimization, and management of your Maps listing, reviews, and posts to win the local 3-pack and keep your profile working hard every single day.",
  },
]

export function Services() {
  return (
    <section id="services" className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-sm font-bold uppercase tracking-wider text-brand-blue">
            What we do
          </p>
          <h2 className="mt-3 text-balance font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Everything you need to get found and get hired
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-2xl border border-border bg-card p-7 transition-shadow hover:shadow-lg"
            >
              <div className="inline-flex size-12 items-center justify-center rounded-xl bg-secondary text-brand-navy">
                <service.icon className="size-6" />
              </div>
              <h3 className="mt-5 font-heading text-xl font-bold text-foreground">
                {service.title}
              </h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
