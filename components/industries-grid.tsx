import {
  Wrench,
  Wind,
  Zap,
  Trees,
  Home,
  Droplets,
  PaintRoller,
  UtensilsCrossed,
  GraduationCap,
  ArrowUpRight,
} from "lucide-react"

const industries = [
  {
    icon: Wrench,
    name: "Plumbing",
    note: "When a pipe bursts, customers search and call the first plumber they find \u2014 local SEO makes that you.",
  },
  {
    icon: Wind,
    name: "HVAC",
    note: "Heating and cooling emergencies spike demand fast, and top Google rankings capture those urgent searches.",
  },
  {
    icon: Zap,
    name: "Electrical",
    note: "Homeowners want a licensed electrician nearby they can trust, and that decision starts on local search.",
  },
  {
    icon: Trees,
    name: "Landscaping",
    note: "Seasonal projects are won by the crews that show up first for \u2018landscaping near me\u2019 every spring.",
  },
  {
    icon: Home,
    name: "Roofing",
    note: "Big-ticket roofing jobs hinge on trust, so ranking and reviews directly decide who gets the estimate.",
  },
  {
    icon: Droplets,
    name: "Cleaning Services",
    note: "Recurring clients pick the company that looks established and reputable in their local search results.",
  },
  {
    icon: PaintRoller,
    name: "Painting",
    note: "Painters compete on portfolio and proximity \u2014 strong local visibility puts your work in front first.",
  },
  {
    icon: UtensilsCrossed,
    name: "Local Restaurants",
    note: "Hungry locals search \u2018best food near me\u2019 daily, and the top spot with great reviews wins the table.",
  },
  {
    icon: GraduationCap,
    name: "Knowledge Commerce",
    note: "Course creators and coaches earn trust through visibility \u2014 ranking locally fills programs and waitlists.",
  },
]

export function IndustriesGrid() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-6xl px-4 pb-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => (
            <button
              key={industry.name}
              type="button"
              className="group flex flex-col rounded-2xl border border-border bg-card p-7 text-left transition-all hover:-translate-y-1 hover:border-brand-blue/40 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="flex items-center justify-between">
                <div className="inline-flex size-12 items-center justify-center rounded-xl bg-secondary text-brand-navy transition-colors group-hover:bg-brand-navy group-hover:text-primary-foreground">
                  <industry.icon className="size-6" />
                </div>
                <ArrowUpRight className="size-5 text-muted-foreground/50 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-blue" />
              </div>
              <h3 className="mt-5 font-heading text-xl font-bold text-foreground">
                {industry.name}
              </h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {industry.note}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
