"use client"

import { useState, type FormEvent } from "react"
import { CheckCircle2, ArrowRight } from "lucide-react"

const fieldClass =
  "w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
const labelClass = "mb-1.5 block text-sm font-semibold text-foreground"

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setError(null)

    const formData = new FormData(event.currentTarget)

    try {
      const response = await fetch("https://formspree.io/f/mzdljjld", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      })

      if (response.ok) {
        setSubmitted(true)
      } else {
        setError("Something went wrong. Please try again or email me directly.")
      }
    } catch {
      setError("Something went wrong. Please try again or email me directly.")
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-border bg-secondary px-6 py-16 text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-accent/20">
          <CheckCircle2 className="size-7 text-foreground" />
        </div>
        <h2 className="mt-5 font-heading text-2xl font-extrabold tracking-tight text-foreground">
          Thanks &mdash; I&apos;ll be in touch.
        </h2>
        <p className="mt-3 max-w-sm text-pretty leading-relaxed text-muted-foreground">
          Your request came through. I personally review every audit request and will
          get back to you within one business day.
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-background p-6 shadow-sm sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>Your name</label>
          <input id="name" name="name" type="text" required autoComplete="name" className={fieldClass} placeholder="Jane Smith" />
        </div>
        <div>
          <label htmlFor="business" className={labelClass}>Business name</label>
          <input id="business" name="business" type="text" required className={fieldClass} placeholder="Smith Plumbing" />
        </div>
        <div>
          <label htmlFor="town" className={labelClass}>Town / city</label>
          <input id="town" name="town" type="text" required className={fieldClass} placeholder="Palatine, IL" />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>Phone</label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" className={fieldClass} placeholder="(847) 555-0123" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="email" className={labelClass}>Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" className={fieldClass} placeholder="jane@smithplumbing.com" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelClass}>What do you need help with?</label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            className={fieldClass}
            placeholder="Tell me what's going on — not enough calls, an outdated website, not showing up on Google Maps..."
          />
        </div>
      </div>

      {error && (
        <p className="mt-4 text-sm text-red-500">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="mt-6 inline-flex h-12 w-full items-center justify-center gap-1.5 rounded-lg bg-accent px-6 text-base font-semibold text-accent-foreground transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? "Sending..." : "Get my free audit"}
        {!loading && <ArrowRight className="size-4" />}
      </button>
      <p className="mt-3 text-center text-sm text-muted-foreground">
        No spam, no obligation. Just a real look at your local search presence.
      </p>
    </form>
  )
}