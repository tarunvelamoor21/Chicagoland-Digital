const towns = [
  "Palatine",
  "Schaumburg",
  "Arlington Heights",
  "Glenview",
  "Niles",
  "Northbrook",
  "Morton Grove",
]

export function TrustBar() {
  return (
    <section id="industries" className="border-y border-border bg-secondary">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-4 lg:flex-row lg:justify-between">
          <p className="shrink-0 font-heading text-sm font-bold uppercase tracking-wider text-foreground/60">
            Proudly serving
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {towns.map((town) => (
              <li
                key={town}
                className="text-sm font-semibold text-foreground/80"
              >
                {town}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
