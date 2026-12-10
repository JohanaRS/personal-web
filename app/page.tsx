import { Header } from "@/components/header"
import { Hero } from "@/components/sections/hero"
import { FAQ } from "@/components/sections/faq"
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

export default function Home() {
  return (
    <>
      <Header />
      <main className="theme-human-evolution">
        <Hero />

        {/* About Preview */}
        <section className="py-20 lg:py-28 bg-card">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-primary font-medium text-sm uppercase tracking-wider">
                  Sobre mí
                </span>
                <h2 className="mt-4 text-3xl sm:text-4xl font-normal text-foreground leading-tight text-balance">
                  Soy Johana Ríos
                </h2>
                <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Coach certificada en PNL, con experiencia en liderazgo tech, calidad de software y transformación organizacional.
                  </p>
                  <p>
                    Creo en un enfoque donde <strong className="text-foreground">lo humano y los procesos se integran</strong>, donde el bienestar y los resultados no son opuestos.
                  </p>
                </div>
                <div className="mt-8">
                  <Button asChild className="gap-2">
                    <Link href="/sobre-mi">
                      Conocé mi historia
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="bg-background rounded-3xl p-8 lg:p-10 border border-border shadow-sm">
                <h3 className="text-xl font-medium italic text-foreground mb-6 pb-4 border-b border-border">
                  Mi enfoque integra
                </h3>
                <ul className="space-y-4">
                  {[
                    "Coaching ejecutivo y organizacional",
                    "Coaching con PNL y neurociencia aplicada",
                    "Experiencia real en liderazgo y gestión de equipos",
                    "Mirada sistémica de procesos y cultura organizacional",
                    "Metodologías de mejora continua y calidad",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <span className="text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Services */}
        <section className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                Servicios
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-normal text-foreground leading-tight text-balance">
                Formas de acompañarte
              </h2>
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                Cada persona, equipo u organización tiene necesidades únicas.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
              {featuredServices.map((service) => (
                <Link
                  key={service.title}
                  href={service.href}
                  className="group flex flex-col bg-card rounded-2xl p-6 border border-border transition-all duration-300 hover:shadow-md hover:border-primary/40 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                  <div className="w-12 h-12 rounded-full border border-primary/25 bg-background flex items-center justify-center mb-5 transition-all duration-300 group-hover:bg-primary group-hover:border-primary">
                    <service.icon className="w-5 h-5 text-primary transition-colors duration-300 group-hover:text-primary-foreground" />
                  </div>
                  <h3 className="text-lg font-medium leading-snug text-foreground mb-2 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {service.description}
                  </p>
                  <span className="mt-auto text-sm font-medium text-primary inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Ver más
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              ))}
            </div>

            <div className="text-center mt-10">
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
        <section className="py-20 lg:py-28 bg-card">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-normal text-foreground mb-5 text-balance">
              {"¿Listo/a para dar el primer paso?"}
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8 max-w-2xl mx-auto">
              El primer paso es conversar. Agendá una sesión exploratoria sin compromiso para conocernos y ver cómo puedo acompañarte.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg">
                <a
                  href="https://calendly.com/johanapaolarios/coaching-con-joha"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Agendar conversación
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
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
