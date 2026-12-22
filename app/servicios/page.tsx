import type { Metadata } from "next"
import { ClosingCta, LinkRows, PageHero, PillLink, Section, SitePage, TextLink } from "@/components/site/primitives"
import { CALENDLY_URL } from "@/components/site/links"
import { PauseLines } from "@/components/site/pause-lines"

export const metadata: Metadata = {
  title: "Servicios | Johana Ríos",
  description:
    "Coaching personal, coaching ejecutivo, consultoría organizacional, charlas, talleres y formación QA. Descubrí cómo puedo acompañarte.",
}

const people = [
  {
    kicker: "Para vos",
    title: "Coaching personal",
    text: "Para entender cómo pensás, sentís y decidís, y elegir hacia dónde ir en cualquier área de tu vida.",
    href: "/servicios/coaching-personal",
  },
  {
    kicker: "Para profesionales y líderes",
    title: "Coaching ejecutivo",
    text: "Para autoliderarte, trabajar tus objetivos profesionales y llegar a tu próximo nivel.",
    href: "/servicios/coaching-ejecutivo",
  },
]

const companies = [
  {
    kicker: "Para empresas",
    title: "Consultoría organizacional",
    text: "Procesos, cultura de calidad y adopción de IA con criterio.",
    href: "/servicios/consultoria-organizacional",
  },
  {
    kicker: "Para eventos y equipos",
    title: "Charlas y talleres",
    text: "Charlas para eventos y comunidades, y talleres prácticos sobre liderazgo, comunicación, calidad e IA.",
    href: "/servicios/talleres-charlas",
  },
  {
    kicker: "Para talento QA",
    title: "Formación y mentoring QA",
    text: "Testing, criterio, comunicación e IA aplicada, para profesionales y para empresas.",
    href: "/servicios/formacion-qa",
  },
]

export default function ServiciosPage() {
  return (
    <SitePage>
      <PageHero
        kicker="Servicios"
        title="Formas de acompañarte"
        lede="Todos los procesos empiezan igual: con una pausa para entender qué está pasando. Elegí el que se parece a tu momento."
        after={<PauseLines className="text-primary/45" />}
      />

      <Section className="pt-12 pb-8 lg:pt-16 lg:pb-12">
        <h2 className="mb-8 text-h2 font-normal">Para personas</h2>
        <LinkRows items={people} />
      </Section>

      <Section id="empresas" className="pt-10 lg:pt-12">
        <h2 className="mb-8 text-h2 font-normal">Para equipos y empresas</h2>
        <LinkRows items={companies} />
      </Section>

      <ClosingCta
        title="¿No sabés cuál necesitás?"
        text="Contame tu situación y buscamos la mejor forma de empezar."
      >
        <PillLink href="/contacto">Conversemos</PillLink>
        <TextLink href={CALENDLY_URL}>Agendar una charla</TextLink>
      </ClosingCta>
    </SitePage>
  )
}
