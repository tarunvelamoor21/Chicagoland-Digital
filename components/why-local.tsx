import { MessagesSquare, FileText, Sparkles } from "lucide-react"

const points = [
  {
    icon: MessagesSquare,
    title: "You can actually reach me",
    description:
      "No ticket queues, no rotating account reps, no waiting days for a reply. When something needs to change, you text or call me directly and it gets handled that day.",
  },
  {
    icon: Sparkles,
    title: "Your site isn't a template",
    description:
      "National agencies run hundreds of clients off the same playbook. I take on a small number of businesses at a time, so what I build is shaped around your services and your customers \u2014 not a cookie-cutter package.",
  },
  {
    icon: FileText,
    title: "No long contracts or hidden fees",
    description:
      "Big firms lock you into year-long retainers padded with overhead and upsells. I keep it month to month and transparent, so you stay because the work is paying off \u2014 not because you're trapped.",
  },
]

export function WhyLocal() {
  return (
    <section className="border-t border-border bg-secondary">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-sm font-bold uppercase tracking-wider text-brand-blue">
            Why local
          </p>
          <h2 className="mt-3 text-balance font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Why a hands-on local operator beats a national agency
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            For a small business, the difference between a solo operator and a big agency
            shows up in the day-to-day &mdash; in how fast you get answers, how custom the
            work is, and what you&apos;re actually locked into.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {points.map((point) => (
            <div
              key={point.title}
              className="rounded-2xl border border-border bg-background p-6"
            >
              <div className="flex size-11 items-center justify-center rounded-xl bg-accent/15">
                <point.icon className="size-5 text-foreground" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-bold text-foreground">
                {point.title}
              </h3>
              <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
