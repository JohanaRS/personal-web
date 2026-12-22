import type { Metadata } from "next"
import {
  ClosingCta,
  Columns,
  Facts,
  PageHero,
  PillLink,
  Section,
  SectionTitle,
  SitePage,
  TextLink,
} from "@/components/site/primitives"
import { CALENDLY_URL } from "@/components/site/links"
import { Photo } from "@/components/site/portrait"

export const metadata: Metadata = {
  title: "Charlas y Talleres | Johana Ríos",
  description:
    "Charlas para eventos y comunidades, y talleres para equipos. Liderazgo, comunicación, adopción de IA, cultura de calidad y transformación organizacional.",
}

const events = [
  { term: "TestingUY", detail: "Conferencia de testing en Uruguay." },
  { term: "UruQAy", detail: "Comunidad de calidad y testing que cofundé." },
  { term: "MITConf", detail: "Conferencia latinoamericana de MujeresIT." },
  { term: "OWU La Meetup", detail: "Encuentro de la comunidad OWU." },
  { term: "Angular Meetup", detail: "Encuentro de la comunidad Angular." },
]

const people = [
  { title: "Liderar desde el cuidado", text: "Equipos sostenibles, donde conviven el bienestar y los resultados." },
  {
    title: "Debugging organizacional",
    text: "Encontrar y resolver los «bugs» que frenan al equipo: comunicación, procesos y dinámicas.",
  },
  { title: "Comunicación en equipos diversos", text: "Herramientas para contextos multiculturales y multidisciplinarios." },
  { title: "Calidad como cultura", text: "La mejora continua como parte del día a día, más allá de los procesos." },
]

const ai = [
  { title: "IA para equipos tech", text: "Qué es, cómo funciona y cómo puede ayudar en el trabajo diario." },
  { title: "Potenciar, no reemplazar", text: "Una nueva forma de trabajar, donde la IA amplifica el criterio humano." },
  { title: "Adopción responsable", text: "Buenas prácticas, riesgos y límites en equipos de desarrollo." },
  { title: "IA aplicada a QA", text: "Flujos de trabajo para testing, documentación y decisiones." },
  { title: "Liderar el cambio con IA", text: "Cómo acompañar a las personas durante una transformación tecnológica." },
]

const formats = [
  { term: "Charla", detail: "De 45 a 90 minutos, para abrir un tema." },
  { term: "Taller", detail: "Medio día o un día completo, con ejercicios prácticos." },
  { term: "Entrenamiento", detail: "Varias sesiones para acompañar al equipo en el cambio." },
  { term: "Laboratorio", detail: "Práctica guiada con herramientas de IA." },
]

export default function TalleresCharlasPage() {
  return (
    <SitePage>
      <PageHero
        tone="warm"
        kicker="Charlas y talleres"
        title="Una pausa para pensar y practicar en comunidad."
        lede="Charlas para eventos y comunidades, y talleres prácticos para equipos. Hablo de liderazgo, comunicación, calidad e IA."
        media={
          <Photo
            photo="charla"
            alt="Johana Ríos en el escenario, dando una charla sobre bugs organizacionales"
            priority
            className="mx-auto aspect-[4/3] max-w-xl object-[35%_50%] lg:mr-0"
          />
        }
      >
        <PillLink href="/contacto">Quiero una charla o un taller</PillLink>
        <TextLink href="#formatos">Ver formatos</TextLink>
      </PageHero>

      <Section id="charlas">
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 className="text-h2 font-normal text-balance">Charlas para eventos y comunidades</h2>
            <p className="mt-4 mb-6 text-lg leading-relaxed text-pretty">
              Comparto lo que vivo todos los días liderando personas, procesos de calidad y adopción de IA. Estos son
              algunos de los espacios donde di charlas.
            </p>
            <TextLink href="/contacto">Invitarme a tu evento</TextLink>
          </div>
          <Facts items={events} />
        </div>
      </Section>

      <Section tone="soft">
        <SectionTitle title="Personas, equipos y calidad" sub="Temas para una charla o un taller." />
        <Columns items={people} cols={2} />
      </Section>

      <Section tone="ocean">
        <SectionTitle
          title="Inteligencia artificial con criterio"
          sub="Desde mi experiencia liderando su adopción en equipos de calidad y desarrollo."
        />
        <Columns items={ai} />
      </Section>

      <Section id="formatos">
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 className="text-h2 font-normal text-balance">Elegí el formato</h2>
            <p className="mt-4 text-lg leading-relaxed text-pretty">Cada propuesta se cotiza a medida.</p>
          </div>
          <Facts items={formats} />
        </div>
      </Section>

      <ClosingCta
        title="¿Qué necesita conversar tu equipo o tu comunidad?"
        text="Contame el contexto y te propongo un encuentro a medida."
      >
        <PillLink href="/contacto">Pedir una propuesta</PillLink>
        <TextLink href={CALENDLY_URL}>Agendar una llamada</TextLink>
      </ClosingCta>
    </SitePage>
  )
}
