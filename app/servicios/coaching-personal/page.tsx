import type { Metadata } from "next"
import {
  ClosingCta,
  Columns,
  Facts,
  PageHero,
  PillLink,
  Price,
  Section,
  SectionTitle,
  SitePage,
  Situations,
  TextLink,
} from "@/components/site/primitives"
import { CALENDLY_URL } from "@/components/site/links"
import { PauseLines } from "@/components/site/pause-lines"

export const metadata: Metadata = {
  title: "Coaching Personal con PNL | Johana Ríos",
  description:
    "Una pausa para entender cómo pensás, sentís y decidís, cambiar los patrones que te frenan y avanzar hacia tus objetivos. Coaching con herramientas de PNL y neurociencia aplicada.",
}

const situations = [
  "Estás atravesando un cambio personal o profesional importante.",
  "Sentís confusión, sobrecarga mental o estancamiento.",
  "Repetís hábitos o dinámicas que ya no te funcionan.",
  "Tenés que decidir algo importante y buscás claridad.",
]

const topics = [
  { title: "Diálogo interno", text: "Autoexigencia, creencias limitantes y patrones emocionales." },
  { title: "Dirección", text: "Valores, prioridades, objetivos y decisiones." },
  { title: "Vida cotidiana", text: "Hábitos, límites y coherencia con lo que querés." },
]

const process = [
  { title: "Encuentro inicial", text: "Nos conocemos y vemos si este espacio es para vos." },
  { title: "Objetivo", text: "Definimos hacia dónde querés ir y qué querés lograr." },
  { title: "Sesiones", text: "Trabajamos con preguntas y herramientas de coaching, PNL y neurociencia aplicada." },
  { title: "Integración", text: "Llevás lo trabajado a tu vida con acciones concretas y cerramos con lo aprendido." },
]

export default function CoachingPersonalPage() {
  return (
    <SitePage>
      <PageHero
        kicker="Coaching personal"
        title={
          <>
            <em className="text-warm">Pará.</em> Escuchate. Elegí.
          </>
        }
        lede="Una pausa para entender cómo pensás, sentís y decidís. Desde ahí, cambiás los patrones que te frenan, elegís hacia dónde ir y avanzás hacia tus objetivos, en cualquier área de tu vida."
        after={<PauseLines className="text-primary/45" />}
      >
        <PillLink href={CALENDLY_URL}>Agendar una charla</PillLink>
        <TextLink href="#valor">Ver el valor de la sesión</TextLink>
      </PageHero>

      <Section>
        <Situations title="Puede ser para vos si…" items={situations} />
      </Section>

      <Section tone="ocean">
        <SectionTitle
          title="Cada persona mira la vida con su propio mapa."
          sub="Está hecho de experiencias, creencias y hábitos. A veces ese mapa te queda chico. En las sesiones lo exploramos, reconocés los patrones que se repiten y practicás nuevas formas de pensar, sentir y actuar. Así, tus objetivos se convierten en pasos concretos."
        />
        <Columns items={topics} />
      </Section>

      <Section>
        <SectionTitle title="Cómo es el proceso" />
        <Columns items={process} cols={4} numbered />
      </Section>

      <Section id="valor" tone="soft">
        <Price
          amount="USD 40"
          unit="por sesión"
          note="Este espacio no es terapia ni reemplaza procesos psicológicos o médicos. Es un acompañamiento orientado al presente, al futuro y a tus propios recursos."
        >
          <h2 className="mb-6 text-h3 font-normal">Qué incluye</h2>
          <Facts
            items={[
              { term: "Encuentro", detail: "Sesión individual de 60 minutos." },
              { term: "Modalidad", detail: "Online o presencial." },
              { term: "Después", detail: "Te llevás reflexiones o acciones concretas para tu día a día." },
              { term: "Cuidado", detail: "Un espacio confidencial y sin juicios." },
            ]}
          />
        </Price>
      </Section>

      <ClosingCta
        title="Empecemos con una charla."
        text="Es un primer encuentro sin compromiso, para conocernos y entender tu momento."
      >
        <PillLink href={CALENDLY_URL}>Agendar una charla</PillLink>
        <TextLink href="/contacto">Prefiero escribirte</TextLink>
      </ClosingCta>
    </SitePage>
  )
}
