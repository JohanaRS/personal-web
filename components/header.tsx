"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { BrandLogo } from "@/components/brand-logo"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X, ChevronDown } from "lucide-react"

const menus = [
  {
    id: "servicios",
    label: "Servicios",
    href: "/servicios",
    all: "Ver todos los servicios",
    items: [
      { label: "Coaching personal", hint: "Para vos", href: "/servicios/coaching-personal" },
      { label: "Coaching ejecutivo", hint: "Para profesionales y líderes", href: "/servicios/coaching-ejecutivo" },
      { label: "Consultoría", hint: "Para empresas", href: "/servicios/consultoria-organizacional" },
      { label: "Charlas y talleres", hint: "Para eventos y equipos", href: "/servicios/talleres-charlas" },
      { label: "Formación y mentoring QA", hint: "Para talento QA", href: "/servicios/formacion-qa" },
    ],
  },
  {
    id: "recursos",
    label: "Recursos",
    href: "/recursos",
    all: "Ver todos los recursos",
    items: [
      { label: "Pausa estratégica", hint: "Para decidir tu foco", href: "/recursos/pausa-estrategica" },
      { label: "Rueda de la Vida", hint: "Para mirar tu vida", href: "/recursos/rueda-de-la-vida" },
      { label: "Radar de Liderazgo", hint: "Para tu liderazgo", href: "/recursos/radar-de-liderazgo" },
      { label: "Ikigai profesional", hint: "Para tu rumbo profesional", href: "/recursos/ikigai-profesional" },
      { label: "PAUSA: IA con criterio", hint: "Para usar IA", href: "/recursos/pausa" },
      { label: "Growth OS", hint: "Para pasar a la acción", href: "/growth-os" },
    ],
  },
]

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const headerRef = useRef<HTMLElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpenMenu(null)
    }
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setOpenMenu(null)
      setIsOpen(false)
    }
    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleEscape)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleEscape)
    }
  }, [])

  // Cierra los menús al cambiar de página
  useEffect(() => {
    setIsOpen(false)
    setOpenMenu(null)
  }, [pathname])

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)
  const isMenuActive = (menu: (typeof menus)[number]) =>
    isActive(menu.href) || menu.items.some((item) => isActive(item.href))

  const navItem = (active: boolean) =>
    `inline-flex items-center gap-1 rounded-md px-3.5 py-2 text-base font-semibold text-primary underline-offset-8 hover:underline ${focusRing} ${
      active ? "underline decoration-2" : ""
    }`

  return (
    <header
      ref={headerRef}
      className={`theme-human-evolution he-editorial fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || isOpen ? "border-border" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[75rem] items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-10">
        <Link
          href="/"
          aria-label="Johana Ríos, ir al inicio"
          className={`flex shrink-0 items-center rounded-md transition-opacity hover:opacity-80 ${focusRing}`}
        >
          <BrandLogo variant="desktop" />
          <BrandLogo variant="mobile" />
        </Link>

        {/* Escritorio */}
        <nav aria-label="Principal" className="hidden items-center gap-2 lg:flex">
          <Link
            href="/sobre-mi"
            aria-current={isActive("/sobre-mi") ? "page" : undefined}
            className={navItem(isActive("/sobre-mi"))}
          >
            Sobre mí
          </Link>

          {menus.map((menu) => (
            <div
              key={menu.id}
              className="relative"
              onMouseEnter={() => setOpenMenu(menu.id)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                aria-expanded={openMenu === menu.id}
                aria-controls={`menu-${menu.id}`}
                onClick={() => setOpenMenu(menu.id)}
                className={navItem(isMenuActive(menu))}
              >
                {menu.label}
                <ChevronDown
                  className={`size-4 transition-transform duration-300 ${openMenu === menu.id ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
              <div
                id={`menu-${menu.id}`}
                hidden={openMenu !== menu.id}
                className="absolute right-0 top-full w-80 pt-2"
              >
                <ul className="rounded-2xl border border-border bg-background p-2 shadow-soft">
                  {menu.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className={`block rounded-xl px-4 py-2.5 hover:bg-card ${focusRing} ${
                          isActive(item.href) ? "bg-card" : ""
                        }`}
                      >
                        <span className="block font-semibold text-primary">{item.label}</span>
                        <span className="block text-sm text-muted-foreground">{item.hint}</span>
                      </Link>
                    </li>
                  ))}
                  <li className="mt-1 border-t border-border pt-1">
                    <Link
                      href={menu.href}
                      className={`block rounded-xl px-4 py-2.5 text-sm font-semibold text-primary hover:bg-card ${focusRing}`}
                    >
                      {menu.all}
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          ))}

          <Button asChild className="ml-4 h-12 px-7 text-base">
            <Link href="/contacto">Conversemos</Link>
          </Button>
        </nav>

        {/* Celular */}
        <button
          type="button"
          className={`-mr-2 rounded-md p-2.5 text-primary lg:hidden ${focusRing}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="menu-celular"
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
        >
          {isOpen ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
        </button>
      </div>

      <nav
        id="menu-celular"
        aria-label="Principal"
        hidden={!isOpen}
        className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background px-5 pb-8 pt-2 sm:px-8 lg:hidden"
      >
        <Link
          href="/sobre-mi"
          className={`block border-b border-border py-4 font-display text-2xl text-primary ${focusRing}`}
        >
          Sobre mí
        </Link>
        {menus.map((menu) => (
          <details key={menu.id} className="group border-b border-border">
            <summary
              className={`flex cursor-pointer list-none items-center justify-between py-4 font-display text-2xl text-primary [&::-webkit-details-marker]:hidden ${focusRing}`}
            >
              {menu.label}
              <ChevronDown className="size-5 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <ul className="pb-4">
              {menu.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={`block py-2.5 font-semibold text-primary ${focusRing}`}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={menu.href}
                  className={`block py-2.5 text-primary underline underline-offset-4 ${focusRing}`}
                >
                  {menu.all}
                </Link>
              </li>
            </ul>
          </details>
        ))}
        <Button asChild className="mt-6 h-12 w-full text-base">
          <Link href="/contacto">Conversemos</Link>
        </Button>
      </nav>
    </header>
  )
}
