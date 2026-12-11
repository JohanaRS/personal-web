import Image from "next/image"
import Link from "next/link"
import { Mail, Instagram, MessageCircle } from "lucide-react"

const quickLinks = [
  { label: "Inicio", href: "/" },
  { label: "Sobre mí", href: "/sobre-mi" },
  { label: "Servicios", href: "/servicios" },
  { label: "Recursos", href: "/recursos" },
  { label: "Contacto", href: "/contacto" },
]

const serviceLinks = [
  { label: "Coaching personal", href: "/servicios/coaching-personal" },
  { label: "Coaching ejecutivo", href: "/servicios/coaching-ejecutivo" },
  { label: "Consultoría organizacional", href: "/servicios/consultoria-organizacional" },
  { label: "Talleres y charlas", href: "/servicios/talleres-charlas" },
  { label: "Formación QA", href: "/servicios/formacion-qa" },
]

const linkClass =
  "text-sm text-foreground/80 hover:text-primary transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring"

export function Footer() {
  return (
    <footer className="theme-human-evolution">
      <div className="surface-inverse surface-deep border-t border-signature/25">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-12 items-start gap-10 lg:gap-12">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-4">
              <Link
                href="/"
                className="isolate inline-flex mb-5 rounded-xl bg-(--brand-ivory) transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring"
              >
                {/* Logo secundario para desktop: the mark fills ~69%x46% of its square canvas, so it is cropped to its visible area. */}
                <span className="relative hidden sm:block h-24 w-40 overflow-hidden rounded-xl">
                  <Image
                    src="/images/logo-secundario.png"
                    alt="Johana Ríos - Liderazgo, Coaching, Calidad"
                    width={190}
                    height={190}
                    className="logo-blend absolute left-1/2 top-1/2 h-[190px] w-[190px] max-w-none -translate-x-1/2 -translate-y-1/2"
                  />
                </span>
                {/* Isotipo para mobile */}
                <span className="relative block sm:hidden h-14 w-14 overflow-hidden rounded-xl">
                  <Image
                    src="/images/logo-isotipo.png"
                    alt="Johana Ríos"
                    width={66}
                    height={66}
                    className="logo-blend absolute left-1/2 top-1/2 h-[66px] w-[66px] max-w-none -translate-x-1/2 -translate-y-1/2"
                  />
                </span>
              </Link>
              <p className="font-display text-lg font-light text-foreground/90 leading-relaxed max-w-xs text-pretty">
                Acompaño procesos de cambio personal, profesional y organizacional 
                desde un enfoque humano e integral.
              </p>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h4 className="text-eyebrow uppercase text-primary mb-5">
                Navegación
              </h4>
              <ul className="flex flex-col gap-3">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="lg:col-span-3">
              <h4 className="text-eyebrow uppercase text-primary mb-5">
                Servicios
              </h4>
              <ul className="flex flex-col gap-3">
                {serviceLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="sm:col-span-2 lg:col-span-3">
              <h4 className="text-eyebrow uppercase text-primary mb-5">Contacto</h4>
              <ul className="flex flex-col gap-4">
                <li>
                  <a
                    href="mailto:johanapaolarios@gmail.com"
                    className={`flex items-center gap-3 ${linkClass}`}
                  >
                    <Mail className="w-4 h-4 text-primary" />
                    johanapaolarios@gmail.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/joharios.coach"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-3 ${linkClass}`}
                  >
                    <Instagram className="w-4 h-4 text-primary" />
                    @joharios.coach
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/59898493203"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-3 ${linkClass}`}
                  >
                    <MessageCircle className="w-4 h-4 text-primary" />
                    +598 98 493 203
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div className="mt-12 pt-7 border-t border-border">
            <p className="text-center text-sm text-muted-foreground">
              © {new Date().getFullYear()} Johana Ríos. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
