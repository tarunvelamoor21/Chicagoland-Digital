export function ContactPageHeader() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-4xl px-4 pb-10 pt-16 text-center sm:px-6 lg:px-8 lg:pb-12 lg:pt-24">
        <p className="font-heading text-sm font-bold uppercase tracking-wider text-brand-blue">
          Contact
        </p>
        <h1 className="mt-3 text-balance font-heading text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          Get your free audit
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          Tell me a bit about your business and what you&apos;re trying to fix. I&apos;ll
          take a look at where you stand on Google and get back to you personally &mdash;
          no pressure, no sales script.
        </p>
      </div>
    </section>
  )
}
