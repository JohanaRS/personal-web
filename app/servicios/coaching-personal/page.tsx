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
  Situations,
  TextLink,
} from "@/components/site/primitives"
import { CALENDLY_URL } from "@/components/site/links"
import { PauseLines } from "@/components/site/pause-lines"
import { ArchPortrait } from "@/components/site/portrait"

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
        media={<ArchPortrait photo="pausa" alt="Johana Ríos sonríe con una taza y un libro, sentada junto a la ventana" position="object-[50%_40%]" />}
        after={<PauseLines className="text-primary/45" />}
      >
        <PillLink href={CALENDLY_URL}>Agendar una charla</PillLink>
        <TextLink href="#valor">Ver opciones y valores</TextLink>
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
        <SectionTitle title="Dos formas de empezar" sub="Elegí la que mejor acompaña tu momento." />
        <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
          <div className="surface-inverse flex flex-col items-start rounded-2xl p-7 sm:p-10 lg:p-12">
            <p className="font-semibold text-signature">Lo que más recomiendo</p>
            <h3 className="mt-3 text-[2.125rem] leading-tight font-normal lg:text-[2.5rem]">Proceso de 8 sesiones</h3>
            <p className="mt-4 text-lg leading-relaxed text-pretty">
              Para trabajar un objetivo en profundidad: entender qué te pasa, probar cambios en tu vida y sostenerlos.
            </p>
            <p className="mt-auto pt-7 font-display text-5xl leading-none tracking-tight lg:text-6xl">USD 288</p>
            <p className="mt-3 mb-8 leading-relaxed text-pretty">USD 36 por sesión. Ahorrás USD 32 en total.</p>
            <div>
              <PillLink href={CALENDLY_URL}>Empezar mi proceso</PillLink>
            </div>
          </div>
          <div className="flex flex-col items-start rounded-2xl border border-foreground/30 p-7 sm:p-10 lg:p-12">
            <p className="font-semibold text-primary">A tu ritmo</p>
            <h3 className="mt-3 text-[2.125rem] leading-tight font-normal lg:text-[2.5rem]">Sesión individual</h3>
            <p className="mt-4 text-lg leading-relaxed text-pretty">
              Una sola sesión puede ser poderosa. Es para vos si querés empezar ahora y avanzar a tu ritmo, sin
              comprometerte con fechas.
            </p>
            <p className="mt-auto pt-7 font-display text-5xl leading-none tracking-tight text-primary lg:text-6xl">USD 40</p>
            <p className="mt-3 mb-8 leading-relaxed text-pretty">Por sesión. Vos decidís cuándo hacer la próxima.</p>
            <div>
              <PillLink href={CALENDLY_URL} variant="outline">
                Empezar a mi ritmo
              </PillLink>
            </div>
          </div>
        </div>
        <div className="mt-12 lg:mt-16">
          <Facts
            items={[
              { term: "Encuentro", detail: "Cada sesión es individual y dura 1 hora." },
              { term: "Modalidad", detail: "Online o presencial." },
              { term: "Después", detail: "Te llevás reflexiones o acciones concretas para tu día a día." },
              { term: "Cuidado", detail: "Un espacio confidencial y sin juicios." },
            ]}
          />
          <p className="mt-6 max-w-[42em] leading-relaxed text-pretty text-muted-foreground">
            Este espacio no es terapia ni reemplaza procesos psicológicos o médicos. Es un acompañamiento orientado al
            presente, al futuro y a tus propios recursos.
          </p>
        </div>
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
