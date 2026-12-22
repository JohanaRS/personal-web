import Image from "next/image"
import Link from "next/link"
import { EMAIL, INSTAGRAM_URL, LINKEDIN_URL, WHATSAPP_URL } from "@/components/site/links"

const links = [
  { label: "LinkedIn", href: LINKEDIN_URL },
  { label: "Instagram", href: INSTAGRAM_URL },
  { label: "WhatsApp", href: WHATSAPP_URL },
  { label: "Email", href: `mailto:${EMAIL}` },
]

export function Footer() {
  return (
    <footer className="theme-human-evolution he-editorial">
      <div className="mx-auto flex max-w-[75rem] flex-col gap-7 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
        <Link
          href="/"
          aria-label="Johana Ríos, ir al inicio"
          className="w-fit rounded-md transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <Image
            src="/brand/logo-horizontal-558.png"
            alt=""
            width={558}
            height={162}
            loading="lazy"
            className="h-auto w-[210px]"
          />
        </Link>
        <div className="flex flex-col gap-3 md:items-end">
          <ul className="flex flex-wrap gap-x-7 gap-y-1">
            {links.map((link) => {
              const external = link.href.startsWith("http")
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="inline-block rounded-sm py-1.5 text-[15px] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Johana Ríos</p>
        </div>
      </div>
    </footer>
  )
}
