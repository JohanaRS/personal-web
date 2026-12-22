import type { ComponentProps, ReactNode } from "react"
import Link from "next/link"
import { ArrowRight, Plus } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function SitePage({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main className="theme-human-evolution he-editorial pt-16 lg:pt-20">{children}</main>
      <Footer />
    </>
  )
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[75rem] px-5 sm:px-8 lg:px-10", className)}>{children}</div>
}

type Tone = "ivory" | "soft" | "warm" | "ocean"

const tones: Record<Tone, string> = {
  ivory: "",
  soft: "bg-card",
  warm: "bg-[color-mix(in_oklab,var(--brand-ivory)_88%,var(--brand-warm))]",
  ocean: "surface-inverse",
}

export function Section({
  children,
  tone = "ivory",
  id,
  className,
}: {
  children: ReactNode
  tone?: Tone
  id?: string
  className?: string
}) {
  return (
    <section id={id} className={cn("scroll-mt-16 py-16 lg:scroll-mt-20 lg:py-26", tones[tone], className)}>
      <Container>{children}</Container>
    </section>
  )
}

/** Reenvía todas las props: Button con asChild le pasa sus estilos y data-slot. */
function SmartLink({ href, children, ...props }: ComponentProps<"a"> & { href: string }) {
  if (/^https?:/.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
        <span className="sr-only"> (se abre en una pestaña nueva)</span>
      </a>
    )
  }
  return (
    <Link href={href} {...props}>
      {children}
    </Link>
  )
}

export function PillLink({
  href,
  children,
  variant = "default",
}: {
  href: string
  children: ReactNode
  variant?: "default" | "outline"
}) {
  return (
    <Button
      asChild
      variant={variant}
      size="lg"
      className={cn("h-12 px-7 text-base", variant === "outline" && "border-foreground/60")}
    >
      <SmartLink href={href}>{children}</SmartLink>
    </Button>
  )
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <SmartLink
      href={href}
      className="inline-block rounded-sm py-1 font-semibold underline decoration-1 underline-offset-[6px] transition-[text-underline-offset] hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      {children}
    </SmartLink>
  )
}

export function Actions({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("flex flex-wrap items-center gap-x-7 gap-y-4", className)}>{children}</div>
}

/** Título con su subtítulo justo debajo. */
export function SectionTitle({ title, sub, className }: { title: ReactNode; sub?: ReactNode; className?: string }) {
  return (
    <div className={cn("mb-10 lg:mb-12", className)}>
      <h2 className="text-h2 font-normal text-balance">{title}</h2>
      {sub && <p className="mt-4 max-w-measure text-lg leading-relaxed text-pretty lg:text-xl">{sub}</p>}
    </div>
  )
}

export function PageHero({
  kicker,
  title,
  lede,
  tone = "ivory",
  media,
  after,
  children,
}: {
  kicker?: string
  title: ReactNode
  lede: ReactNode
  tone?: Tone
  media?: ReactNode
  after?: ReactNode
  children?: ReactNode
}) {
  return (
    <section className={cn("overflow-hidden", tones[tone])}>
      <Container
        className={cn(
          "py-12 lg:py-20",
          media && "grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-16 lg:pt-12 lg:pb-14",
          after && !media && "pb-8 lg:pb-12",
        )}
      >
        <div>
          {kicker && <p className="mb-5 font-semibold text-primary">{kicker}</p>}
          <h1 className={cn("text-display font-normal text-balance", !media && "max-w-[17ch]")}>{title}</h1>
          <p className="mt-6 max-w-[34em] text-lg leading-relaxed text-pretty lg:mt-7 lg:text-xl">{lede}</p>
          {children && <Actions className="mt-8 lg:mt-9">{children}</Actions>}
        </div>
        {media}
      </Container>
      {after}
    </section>
  )
}

/** Frases en las que la persona se reconoce. */
export function Situations({ title, items }: { title: ReactNode; items: string[] }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
      <h2 className="text-h2 font-normal text-balance">{title}</h2>
      <ul>
        {items.map((item) => (
          <li
            key={item}
            className="border-t border-foreground/25 py-5 font-display text-[1.375rem] leading-snug text-pretty last:pb-0 lg:py-6 lg:text-[1.75rem]"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Columnas con una línea fina arriba. */
export function Columns({
  items,
  cols = 3,
  numbered = false,
}: {
  items: { title: string; text: ReactNode }[]
  cols?: 2 | 3 | 4
  numbered?: boolean
}) {
  const List = numbered ? "ol" : "ul"
  return (
    <List
      className={cn(
        "grid gap-x-11 gap-y-8 lg:gap-y-12",
        cols === 2 && "sm:grid-cols-2",
        cols === 3 && "sm:grid-cols-2 lg:grid-cols-3",
        cols === 4 && "sm:grid-cols-2 lg:grid-cols-4",
      )}
    >
      {items.map((item, i) => (
        <li key={item.title} className="border-t border-foreground/30 pt-5 lg:pt-6">
          <h3 className="text-h3 font-normal text-balance">
            {numbered && <span className="mr-3 text-[max(1.5rem,1em)] text-warm-ink">{i + 1}</span>}
            {item.title}
          </h3>
          <p className="mt-2.5 leading-relaxed text-pretty">{item.text}</p>
        </li>
      ))}
    </List>
  )
}

/** Dato a la izquierda, detalle a la derecha. */
export function Facts({ items }: { items: { term: string; detail: ReactNode }[] }) {
  return (
    <dl>
      {items.map((item) => (
        <div
          key={item.term}
          className="grid gap-x-6 gap-y-1 border-t border-foreground/25 py-4 sm:grid-cols-[12rem_1fr]"
        >
          <dt className="font-display text-[1.3125rem] leading-snug">{item.term}</dt>
          <dd className="leading-relaxed text-pretty">{item.detail}</dd>
        </div>
      ))}
    </dl>
  )
}

export function LinkRows({
  items,
}: {
  items: { kicker?: string; title: string; text: string; href: string }[]
}) {
  return (
    <ul className="border-b border-foreground/25">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="group grid grid-cols-[1fr_1.75rem] items-center gap-x-6 gap-y-1.5 border-t border-foreground/25 py-7 transition-colors hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:grid-cols-[14rem_1fr_2rem] lg:py-9"
          >
            {item.kicker && (
              <span className="col-span-2 font-semibold text-primary lg:col-span-1">{item.kicker}</span>
            )}
            <span className={cn(!item.kicker && "lg:col-span-2")}>
              <span className="block font-display text-[1.75rem] leading-tight lg:text-4xl">{item.title}</span>
              <span className="mt-2 block max-w-[36em] leading-relaxed text-pretty">{item.text}</span>
            </span>
            <ArrowRight
              className="size-6 text-primary transition-transform duration-300 group-hover:translate-x-1.5"
              aria-hidden="true"
            />
          </Link>
        </li>
      ))}
    </ul>
  )
}

/** Fila que se despliega sin JavaScript. */
export function Disclosure({ title, text, children }: { title: string; text?: string; children: ReactNode }) {
  return (
    <details className="group border-t border-foreground/25 last:border-b">
      <summary className="grid cursor-pointer list-none grid-cols-[1fr_1.75rem] items-start gap-6 rounded-sm py-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:py-7 [&::-webkit-details-marker]:hidden">
        <span>
          <span className="block font-display text-2xl leading-snug lg:text-[1.75rem]">{title}</span>
          {text && <span className="mt-2 block max-w-[42em] leading-relaxed text-pretty">{text}</span>}
        </span>
        <Plus
          className="mt-1 size-6 text-primary transition-transform duration-300 group-open:rotate-45"
          aria-hidden="true"
        />
      </summary>
      <div className="max-w-[42em] pb-8 leading-relaxed">{children}</div>
    </details>
  )
}

export function Price({
  amount,
  unit,
  children,
  note,
}: {
  amount: string
  unit?: string
  children: ReactNode
  note?: ReactNode
}) {
  return (
    <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-start lg:gap-20">
      <p>
        <span className="block font-display text-6xl leading-none tracking-tight text-primary lg:text-7xl">{amount}</span>
        {unit && <span className="mt-3 block text-lg">{unit}</span>}
      </p>
      <div>
        {children}
        {note && <p className="mt-6 max-w-[42em] leading-relaxed text-muted-foreground text-pretty">{note}</p>}
      </div>
    </div>
  )
}

/** Único bloque aqua de cada página: la invitación final. */
export function ClosingCta({ title, text, children }: { title: ReactNode; text: ReactNode; children: ReactNode }) {
  return (
    <section className="bg-signature text-brand-primary [--foreground:var(--brand-primary)]">
      <Container className="py-16 text-center lg:py-26">
        <h2 className="mx-auto max-w-[18em] text-h2 font-normal text-balance">{title}</h2>
        <p className="mx-auto mt-5 max-w-[34em] text-lg leading-relaxed text-pretty">{text}</p>
        <Actions className="mt-8 justify-center">{children}</Actions>
      </Container>
    </section>
  )
}
