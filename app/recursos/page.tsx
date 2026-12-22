import type { Metadata } from "next"
import {
  ClosingCta,
  Container,
  LinkRows,
  PageHero,
  PillLink,
  Section,
  SectionTitle,
  SitePage,
  TextLink,
} from "@/components/site/primitives"
import { PauseLines } from "@/components/site/pause-lines"

export const metadata: Metadata = {
  title: "Recursos | Johana Ríos",
  description:
    "Recursos gratuitos y autoguiados para reflexionar sobre tu vida, tu liderazgo, tu propósito y tu foco. Sin cuenta ni correo.",
  alternates: { canonical: "/recursos" },
}

const tools = [
  {
    kicker: "Para mirar tu vida",
    title: "Rueda de la Vida",
    text: "Evaluá ocho áreas y descubrí dónde estás hoy y dónde te gustaría estar.",
    href: "/recursos/rueda-de-la-vida",
  },
  {
    kicker: "Para tu liderazgo",
    title: "Radar de Liderazgo",
    text: "Observá cómo te relacionás con vos, con las personas, con el equipo y con el contexto.",
    href: "/recursos/radar-de-liderazgo",
  },
  {
    kicker: "Para tu rumbo",
    title: "Ikigai profesional",
    text: "Explorá tu identidad, tu propósito y tu dirección, y descargá tu diagrama.",
    href: "/recursos/ikigai-profesional",
  },
  {
    kicker: "Para usar IA",
    title: "PAUSA: IA con criterio",
    text: "Cinco preguntas para decidir qué ayuda pedirle a la IA y revisar lo que obtenés.",
    href: "/recursos/pausa",
  },
]

export default function RecursosPage() {
  return (
    <SitePage>
      <PageHero
        kicker="Recursos gratuitos"
        title="Herramientas para pensar con claridad"
        lede="Las hacés a tu ritmo, sin cuenta ni correo. Tus respuestas se quedan en tu navegador."
      />

      <section className="surface-inverse overflow-hidden">
        <PauseLines className="mt-10 text-signature/60" />
        <Container className="pt-8 pb-16 lg:pt-10 lg:pb-20">
          <p className="mb-4 font-semibold text-signature">Empezá por acá</p>
          <h2 className="text-h2 font-normal">Pausa estratégica</h2>
          <p className="mt-4 mb-8 max-w-[34em] text-lg leading-relaxed text-pretty">
            Distinguí lo importante de lo urgente, elegí una prioridad y salí con un próximo paso concreto. De 5 a 8
            minutos.
          </p>
          <PillLink href="/recursos/pausa-estrategica">Hacer mi pausa</PillLink>
        </Container>
      </section>

      <Section>
        <SectionTitle title="¿Qué necesitás mirar hoy?" />
        <LinkRows items={tools} />
      </Section>

      <Section tone="soft">
        <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <h2 className="text-h2 font-normal">Growth OS</h2>
          <div>
            <p className="max-w-[34em] text-lg leading-relaxed text-pretty">
              Un espacio para pasar de la idea a la acción: objetivos, metas, indicadores y avances. Está en versión
              piloto y se usa con una cuenta.
            </p>
            <div className="mt-5">
              <TextLink href="/growth-os">Conocer Growth OS</TextLink>
            </div>
          </div>
        </div>
      </Section>

      <ClosingCta
        title="¿Querés profundizar en lo que viste?"
        text="Podemos trabajarlo en un proceso de coaching, a partir de tus respuestas."
      >
        <PillLink href="/contacto">Conversemos</PillLink>
        <TextLink href="/servicios">Ver servicios</TextLink>
      </ClosingCta>
    </SitePage>
  )
}
