import { Check, Minus } from "lucide-react"
import { cn } from "@/lib/utils"

const tierNames = ["Starter", "Growth", "Pro"] as const

const rows: { feature: string; values: (boolean | string)[] }[] = [
  { feature: "Custom website included", values: [true, true, true] },
  { feature: "Mobile-first responsive design", values: [true, true, true] },
  { feature: "Contact form & click-to-call", values: [true, true, true] },
  { feature: "Google Business Profile setup", values: [true, true, true] },
  { feature: "On-page SEO", values: ["Basic", "Advanced", "Advanced"] },
  { feature: "Hosting included", values: [true, false, false] },
  { feature: "Ongoing local SEO & content", values: [false, true, true] },
  { feature: "Google Business Profile management", values: [false, true, true] },
  { feature: "Review generation & responses", values: [false, true, true] },
  { feature: "Monthly reporting & strategy call", values: [false, true, true] },
  { feature: "Priority support", values: [false, true, true] },
  { feature: "Direct founder access", values: [false, true, true] },
  { feature: "Multi-location SEO", values: [false, false, true] },
  { feature: "Service landing pages", values: [false, false, true] },
  { feature: "Competitor tracking", values: [false, false, true] },
  { feature: "Paid search management", values: [false, false, true] },
]

function Cell({ value }: { value: boolean | string }) {
  if (typeof value === "string") {
    return <span className="text-sm font-semibold text-foreground">{value}</span>
  }
  return value ? (
    <Check className="mx-auto size-5 text-accent" aria-label="Included" />
  ) : (
    <Minus className="mx-auto size-5 text-muted-foreground/40" aria-label="Not included" />
  )
}

export function FeatureComparison() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Compare every plan
          </h2>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            See exactly what&apos;s included at each tier so you can pick the right fit.
          </p>
        </div>

        <div className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse">
            <thead>
              <tr>
                <th className="sticky left-0 bg-background py-4 text-left font-heading text-sm font-bold uppercase tracking-wider text-muted-foreground">
                  Feature
                </th>
                {tierNames.map((name) => (
                  <th
                    key={name}
                    className={cn(
                      "px-4 py-4 text-center font-heading text-base font-bold",
                      name === "Growth" ? "text-accent" : "text-foreground",
                    )}
                  >
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr
                  key={row.feature}
                  className={cn("border-t border-border", i % 2 === 1 && "bg-secondary/40")}
                >
                  <td className="sticky left-0 bg-inherit py-4 pr-4 text-left text-sm font-medium text-foreground">
                    {row.feature}
                  </td>
                  {row.values.map((value, idx) => (
                    <td
                      key={idx}
                      className={cn(
                        "px-4 py-4 text-center",
                        tierNames[idx] === "Growth" && "bg-accent/5",
                      )}
                    >
                      <Cell value={value} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
