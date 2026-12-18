// Magic UI bento grid, adapted: PixelScam palette, Next links, no shadcn Button / icon packages.
import Link from "next/link"
import { type ComponentPropsWithoutRef, type ReactNode } from "react"

import { cn } from "@/lib/utils"

interface BentoGridProps extends ComponentPropsWithoutRef<"div"> {
  children: ReactNode
  className?: string
}

interface BentoCardProps extends ComponentPropsWithoutRef<"div"> {
  name: string
  className: string
  background: ReactNode
  Icon: React.ElementType
  description: string
  href: string
  cta: string
}

const Arrow = () => (
  <svg className="ms-2 h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
)

const BentoGrid = ({ children, className, ...props }: BentoGridProps) => (
  <div className={cn("grid w-full auto-rows-[20rem] grid-cols-3 gap-4", className)} {...props}>
    {children}
  </div>
)

const BentoCard = ({ name, className, background, Icon, description, href, cta, ...props }: BentoCardProps) => (
  <div
    className={cn(
      "group relative col-span-3 flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface",
      "transform-gpu [box-shadow:0_-20px_80px_-20px_rgb(250_204_21/0.08)_inset] transition-colors hover:border-primary/50",
      className
    )}
    {...props}
  >
    <div>{background}</div>
    <div className="relative z-10 p-5">
      <div className="pointer-events-none flex transform-gpu flex-col gap-1 transition-all duration-300 lg:group-hover:-translate-y-10">
        <Icon className="h-11 w-11 origin-left transform-gpu text-primary transition-all duration-300 ease-in-out group-hover:scale-75" />
        <h3 className="mt-2 text-xl font-semibold text-text">{name}</h3>
        <p className="max-w-lg text-muted">{description}</p>
      </div>
      <div className="mt-3 flex lg:hidden">
        <Link href={href} className="inline-flex min-h-11 items-center font-semibold text-primary">{cta}<Arrow /></Link>
      </div>
    </div>
    <div className="pointer-events-none absolute bottom-0 z-10 hidden w-full translate-y-10 transform-gpu flex-row items-center p-5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 lg:flex">
      <Link href={href} className="pointer-events-auto inline-flex items-center font-semibold text-primary">{cta}<Arrow /></Link>
    </div>
    <div className="pointer-events-none absolute inset-0 transform-gpu transition-all duration-300 group-hover:bg-primary/[0.03]" />
  </div>
)

export { BentoCard, BentoGrid }
