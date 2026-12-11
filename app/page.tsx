import { Header } from "@/components/header"
import { Hero } from "@/components/sections/hero"
import { FAQ } from "@/components/sections/faq"
import { EvolutionLines } from "@/components/sections/evolution-lines"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowRight, User, Briefcase, Building2, UsersRound, GraduationCap } from "lucide-react"
import Link from "next/link"

const featuredServices = [
  {
    icon: User,
    title: "Coaching Personal",
    description: "Claridad, nuevos hábitos y bienestar para tu vida personal.",
    href: "/servicios/coaching-personal",
  },
  {
    icon: Briefcase,
    title: "Coaching Ejecutivo",
    description: "Liderazgo, comunicación y toma de decisiones para profesionales.",
    href: "/servicios/coaching-ejecutivo",
  },
  {
    icon: Building2,
    title: "Consultoría Organizacional",
    description: "Transformación de equipos, procesos y cultura de calidad.",
    href: "/servicios/consultoria-organizacional",
  },
  {
    icon: UsersRound,
    title: "Talleres y Charlas",
    description: "Instancias formativas para equipos y organizaciones.",
    href: "/servicios/talleres-charlas",
  },
  {
    icon: GraduationCap,
    title: "Formación y Mentoring QA",
    description: "Acompañamiento para talento QA y equipos de calidad.",
    href: "/servicios/formacion-qa",
  },
]

const serviceAccents = [
  { color: "var(--brand-secondary)", iconClass: "text-foreground" },
  { color: "var(--brand-primary)", iconClass: "text-primary-foreground" },
  { color: "var(--brand-signature)", iconClass: "text-primary" },
  { color: "var(--brand-warm)", iconClass: "text-primary-foreground" },
  { color: "var(--brand-graphite)", iconClass: "text-primary-foreground" },
]

export default function Home() {
  return (
    <>
      <Header />
      <main className="theme-human-evolution">
        <Hero />

        {/* About Preview */}
        <section className="py-section-sm lg:py-section bg-background">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-6">
                <span className="text-eyebrow uppercase text-primary">
                  Sobre mí
                </span>
                <h2 className="mt-5 text-h1 font-light text-foreground text-balance">
                  Soy Johana Ríos
                </h2>
                <div className="mt-8 flex flex-col gap-5 text-body text-muted-foreground max-w-xl">
                  <p>
                    Coach certificada en PNL, con experiencia en liderazgo tech, calidad de software y transformación organizacional.
                  </p>
                  <p>
                    Creo en un enfoque donde <strong className="font-display italic font-normal text-[1.15em] text-primary">lo humano y los procesos se integran</strong>, donde el bienestar y los resultados no son opuestos.
                  </p>
                </div>
                <div className="mt-10">
                  <Button asChild size="lg" className="h-12 gap-2 px-7">
                    <Link href="/sobre-mi">
                      Conocé mi historia
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-6 relative">
                <div
                  className="absolute -inset-3 rounded-t-full rounded-b-3xl border border-primary/20 hidden sm:block"
                  aria-hidden="true"
                />
                <div className="relative bg-card rounded-t-full rounded-b-2xl px-7 sm:px-12 lg:px-14 pt-28 sm:pt-36 lg:pt-40 pb-10 sm:pb-12">
                  <h3 className="text-h3 font-normal italic text-primary text-center mb-8">
                    Mi enfoque integra
                  </h3>
                  <ul className="flex flex-col border-t border-primary/15">
                    {[
                      "Coaching ejecutivo y organizacional",
                      "Coaching con PNL y neurociencia aplicada",
                      "Experiencia real en liderazgo y gestión de equipos",
                      "Mirada sistémica de procesos y cultura organizacional",
                      "Metodologías de mejora continua y calidad",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-4 py-4 border-b border-primary/15">
                        <span className="mt-2.5 h-px w-5 shrink-0 bg-warm" aria-hidden="true" />
                        <span className="text-foreground leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Services */}
        <section className="py-section-sm lg:py-section bg-card">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 lg:mb-16">
              <div>
                <span className="text-eyebrow uppercase text-primary">
                  Servicios
                </span>
                <h2 className="mt-5 text-h1 font-light text-foreground text-balance">
                  Formas de acompañarte
                </h2>
              </div>
              <p className="text-body text-muted-foreground max-w-sm lg:text-right text-pretty">
                Cada persona, equipo u organización tiene necesidades únicas.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
              {featuredServices.map((service, index) => {
                const accent = serviceAccents[index]
                const isFeatured = index < 2
                return (
                  <Link
                    key={service.title}
                    href={service.href}
                    style={{ ["--svc" as string]: accent.color }}
                    className={`group relative flex flex-col overflow-hidden bg-background rounded-2xl border border-primary/15 p-6 sm:p-7 transition-colors duration-300 hover:border-(--svc) focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring ${
                      isFeatured ? "lg:col-span-3 lg:p-10 lg:min-h-72" : "lg:col-span-2 lg:min-h-64"
                    } ${index === featuredServices.length - 1 ? "sm:col-span-2 lg:col-span-2" : ""}`}
                  >
                    <span
                      className="absolute -right-10 -top-10 h-28 w-28 rounded-full border border-(--svc) opacity-40 transition-transform duration-500 group-hover:scale-125"
                      aria-hidden="true"
                    />
                    <div
                      className={`w-11 h-11 rounded-full flex items-center justify-center mb-8 bg-(--svc) ${accent.iconClass}`}
                    >
                      <service.icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3
                      className={`font-normal text-foreground mb-3 text-balance ${
                        isFeatured ? "text-h2" : "text-h3"
                      }`}
                    >
                      {service.title}
                    </h3>
                    <p className={`text-muted-foreground mb-8 text-pretty ${isFeatured ? "text-body max-w-md" : "text-sm leading-relaxed"}`}>
                      {service.description}
                    </p>
                    <span className="mt-auto text-sm font-medium text-primary inline-flex items-center gap-1.5 group-hover:gap-3 transition-all">
                      Ver más
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                )
              })}
            </div>

            <div className="text-center mt-12">
              <Button asChild variant="outline" size="lg" className="gap-2">
                <Link href="/servicios">
                  Ver todos los servicios
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <FAQ />

        {/* Final CTA */}
        <section className="surface-inverse relative isolate overflow-hidden py-section">
          <EvolutionLines className="pointer-events-none absolute -left-32 top-1/2 -z-10 h-[150%] w-auto -translate-y-1/2 -scale-x-100 text-signature opacity-25" />
          <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8 text-center">
            <h2 className="text-display font-light text-foreground mb-8 text-balance">
              {"¿Listo/a para dar el "}
              <span className="italic font-normal text-primary">primer paso</span>
              {"?"}
            </h2>
            <p className="text-body text-muted-foreground mb-10 max-w-2xl mx-auto text-pretty">
              El primer paso es conversar. Agendá una sesión exploratoria sin compromiso para conocernos y ver cómo puedo acompañarte.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="h-12 px-8 text-base">
                <a
                  href="https://calendly.com/johanapaolarios/coaching-con-joha"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Agendar conversación
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-12 px-8 text-base border-foreground/45 text-foreground hover:bg-foreground hover:text-background hover:border-foreground"
              >
                <Link href="/contacto">
                  Escribime
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
