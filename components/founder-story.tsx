import Image from "next/image"

export function FounderStory() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <p className="font-heading text-sm font-bold uppercase tracking-wider text-brand-blue">
              Meet the founder
            </p>
            <h2 className="mt-3 text-balance font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Hi, I&apos;m Tarun.
            </h2>
            <div className="mt-5 space-y-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              <p>
                I grew up in the Palatine area and went to Fremd, so the northwest
                suburbs have always been home. After earning my statistics and data
                science degree at the University of Illinois, I put that background to
                work for the local businesses I grew up around.
              </p>
              <p>
                Most marketing companies treat SEO like a black box &mdash; they sell a
                package, hand the work to someone you&apos;ll never meet, and send a
                report you can&apos;t question. I come at it from the technical side: I
                understand how sites are built, how search engines decide what ranks, and
                how to read the numbers that show whether it&apos;s working.
              </p>
              <p>
                So that&apos;s how I run Chicagoland Digital. I build the websites, do the
                SEO, and read the data myself &mdash; no outsourcing, no middlemen. When
                you hire me, you get me: one person accountable for your results.
              </p>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <figure className="mx-auto w-full max-w-sm">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border bg-secondary shadow-sm">
                <Image
                  src="/founder-tarun.jpg"
                  alt="Tarun Velamoor, founder of Chicagoland Digital"
                  fill
                  sizes="(min-width: 1024px) 24rem, 90vw"
                  className="object-cover"
                  priority
                />
              </div>
              <figcaption className="mt-3 text-center text-sm text-muted-foreground">
                Tarun Velamoor &mdash; Founder, University of Illinois &apos;26
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
