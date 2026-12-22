import {
  Actions,
  ClosingCta,
  Columns,
  Container,
  Facts,
  PageHero,
  PillLink,
  Section,
  SectionTitle,
  SitePage,
  TextLink,
} from "@/components/site/primitives"
import { PauseLines } from "@/components/site/pause-lines"
import { ArchPortrait, Photo } from "@/components/site/portrait"

const moments = [
  { title: "Un cambio", text: "Estás atravesando una transición personal o profesional." },
  { title: "Un bloqueo", text: "Repetís patrones que ya no te sirven y te cuesta salir." },
  { title: "Una decisión", text: "Necesitás elegir y hay demasiado ruido alrededor." },
]

const credentials = [
  { term: "Coaching", detail: "Coach profesional y coach ejecutiva, con herramientas de PNL." },
  { term: "Liderazgo tech", detail: "Especializada en calidad, procesos y transformación organizacional." },
  { term: "Inteligencia artificial", detail: "Experiencia diseñando y liderando su adopción." },
]

export default function Home() {
  return (
    <SitePage>
      <PageHero
        title={
          <>
            La claridad empieza con una <em className="text-warm">pausa.</em>
          </>
        }
        lede="Pausas estratégicas para mirar con consciencia cómo estás, qué necesitás y qué querés."
        media={
          <ArchPortrait
            photo="hero"
            alt="Johana Ríos, coach profesional y coach ejecutiva"
            position="object-[50%_38%]"
            tag={
              <>
                <p className="font-display text-xl leading-snug lg:text-[1.4375rem]">
                  Coach profesional
                  <br />y coach ejecutiva.
                </p>
                <p className="mt-2 text-sm leading-relaxed font-semibold lg:text-[15px]">
                  Con herramientas de PNL.
                  <br />
                  Más de 10 años de experiencia en tech y liderazgo.
                </p>
              </>
            }
          />
        }
        after={<PauseLines animate className="text-primary/45" />}
      >
        <PillLink href="/contacto">Conversemos</PillLink>
        <TextLink href="/sobre-mi#como-acompano">Conocer cómo acompaño</TextLink>
      </PageHero>

      <Section className="pb-12 lg:pb-14">
        <SectionTitle
          title="Hay momentos que piden otra mirada."
          sub="No hace falta tener todo claro para empezar."
        />
        <Columns items={moments} />
      </Section>

      <Section id="formas" className="pt-8 lg:pt-12">
        <SectionTitle title="Formas de acompañarte" sub="Elegí por dónde empezar." />
        <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
          <div className="surface-inverse flex flex-col items-start rounded-2xl p-7 sm:p-10 lg:p-12">
            <h3 className="text-[2.125rem] leading-tight font-normal lg:text-[2.5rem]">Coaching personal</h3>
            <p className="mt-4 font-display text-2xl leading-snug text-signature">Pará. Escuchate. Elegí.</p>
            <p className="mt-4 mb-8 max-w-[27em] leading-relaxed text-pretty">
              Una pausa para entender cómo pensás, sentís y decidís. Desde ahí, cambiás los patrones que te frenan,
              elegís hacia dónde ir y avanzás hacia tus objetivos, en cualquier área de tu vida.
            </p>
            <div className="mt-auto">
              <PillLink href="/servicios/coaching-personal">Conocer el proceso</PillLink>
            </div>
          </div>
          <div className="flex flex-col items-start rounded-2xl border border-foreground/30 p-7 sm:p-10 lg:p-12">
            <h3 className="text-[2.125rem] leading-tight font-normal lg:text-[2.5rem]">Coaching ejecutivo</h3>
            <p className="mt-4 max-w-[17em] font-display text-2xl leading-snug">
              Para autoliderarte y mejorar sin romperte en el intento.
            </p>
            <p className="mt-4 mb-8 max-w-[27em] leading-relaxed text-pretty">
              Una pausa para preguntarte quién sos en tu trabajo, quién querés ser y cómo llegar a tu próximo nivel.
              Desde ahí, convertís tus objetivos profesionales en acciones concretas.
            </p>
            <div className="mt-auto">
              <PillLink href="/servicios/coaching-ejecutivo" variant="outline">
                Conocer el acompañamiento
              </PillLink>
            </div>
          </div>
        </div>
        <Actions className="mt-7 justify-between px-1">
          <p className="text-lg">¿Buscás algo para tu equipo o empresa?</p>
          <TextLink href="/servicios#empresas">Conocer consultoría, charlas y talleres</TextLink>
        </Actions>
      </Section>

      <section className="surface-inverse py-16 lg:py-24">
        <Container className="grid items-center gap-9 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <Photo photo="about" alt="Johana Ríos con una taza de café y un cuaderno" className="aspect-square object-[50%_25%] lg:aspect-[5/6]" />
          <div>
            <h2 className="text-h2 font-normal text-balance">Soy Joha, coach y líder tech.</h2>
            <p className="mt-6 mb-7 text-lg leading-relaxed text-pretty">
              Tengo más de 10 años de experiencia en tech y liderazgo. Ahí descubrí que los resultados dependen de cómo
              las personas se comunican, cómo viven su trabajo y qué tan congruente es con el resto de su vida.
            </p>
            <Facts items={credentials} />
            <div className="mt-6">
              <TextLink href="/sobre-mi">Conocé mi historia</TextLink>
            </div>
          </div>
        </Container>
      </section>

      <ClosingCta title="El primer paso es conversar." text="Una primera charla para conocernos, sin compromiso.">
        <PillLink href="/contacto">Conversemos</PillLink>
        <TextLink href="/recursos/pausa-estrategica">Prefiero empezar con una pausa breve</TextLink>
      </ClosingCta>
    </SitePage>
  )
}
