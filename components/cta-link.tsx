import type { AnchorHTMLAttributes } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"

const base =
  "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:size-4 [&_svg]:shrink-0"

const sizes = {
  md: "h-10 px-4",
  lg: "h-12 px-6 text-base",
}

const variants = {
  accent: "bg-accent text-accent-foreground hover:bg-accent/90",
  navy: "bg-primary text-primary-foreground hover:bg-primary/90",
  outline: "border border-border bg-background text-foreground hover:bg-secondary",
}

type CtaLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
}

export function CtaLink({
  variant = "accent",
  size = "md",
  className,
  children,
  href = "#",
  ...props
}: CtaLinkProps) {
  const classes = cn(base, sizes[size], variants[variant], className)
  const isInternal = href.startsWith("/")

  if (isInternal) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <a href={href} className={classes} {...props}>
      {children}
    </a>
  )
}
