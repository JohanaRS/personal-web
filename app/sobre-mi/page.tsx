import type { Metadata } from "next"
import {
  ClosingCta,
  Columns,
  Container,
  Facts,
  LinkRows,
  PageHero,
  PillLink,
  Section,
  SectionTitle,
  SitePage,
  TextLink,
} from "@/components/site/primitives"
import { LINKEDIN_URL } from "@/components/site/links"
import { PauseLines } from "@/components/site/pause-lines"
import { ArchPortrait, Photo } from "@/components/site/portrait"

export const metadata: Metadata = {
  title: "Sobre mí | Johana Ríos",
  description:
    "Conocé mi historia, formación y enfoque. Coach profesional y coach ejecutiva con herramientas de PNL, líder tech especializada en calidad, procesos y transformación organizacional.",
}

const story = [
  {
    title: "La tecnología",
    text: "Trabajo como manager en una software factory, donde lidero procesos de calidad y la adopción de IA. En este camino descubrí que los resultados dependen de cómo las personas se comunican, cómo viven su trabajo y qué tan congruente es con el resto de su vida.",
  },
  {
    title: "El coaching",
    text: "Me formé como coach profesional y coach ejecutiva, con herramientas de PNL. Sigo estudiando neurociencia aplicada, liderazgo y desarrollo humano.",
  },
  {
    title: "Hoy, los dos mundos",
    text: "Acompaño a personas, líderes y equipos a hacer una pausa, ordenar lo que abruma y tomar mejores decisiones.",
  },
]

const steps = [
  { title: "Preguntas que abren", text: "Empiezo por escuchar. Las preguntas ayudan a ver lo que todavía no se ve." },
  { title: "Estructura y orden", text: "Ordenamos el ruido con una metodología clara, que sostiene sin ser rígida." },
  { title: "Foco y prioridad", text: "Buscamos qué es importante de verdad. No se trata de hacer más." },
  { title: "Acción sostenible", text: "Cada sesión termina con pasos concretos, que cuidan tu energía y tu bienestar." },
]

const communities = [
  {
    kicker: "Cofundadora",
    title: "UruQAy",
    text: "Comunidad de calidad y testing en Uruguay.",
    href: "https://uruqay.com/",
  },
  {
    kicker: "Cofundadora",
    title: "Entre Líderes",
    text: "Comunidad para líderes que quieren delegar con confianza y usar la IA con criterio.",
    href: "https://entrelideres.club/",
  },
  {
    kicker: "Colaboradora y mentora",
    title: "MujeresIT",
    text: "Comunidad de mujeres en tecnología que trabaja por la equidad de género.",
    href: "https://mujeresit.com/",
  },
]

const background = [
  { term: "Coaching", detail: "Coach profesional y coach ejecutiva, con herramientas de PNL y neurociencia aplicada." },
  { term: "Liderazgo tech", detail: "Más de 10 años de experiencia, con foco en calidad, procesos y transformación organizacional." },
  { term: "Inteligencia artificial", detail: "Experiencia diseñando y liderando su adopción en equipos de tecnología." },
]

export default function SobreMiPage() {
  return (
    <SitePage>
      <PageHero
        kicker="Sobre mí"
        title="Soy Joha, y este es mi camino."
        lede="De la tecnología y la calidad de software al coaching y la transformación organizacional. Un recorrido que une lo técnico con lo humano."
        media={<ArchPortrait photo="about" alt="Johana Ríos con una taza de café y un cuaderno" />}
      >
        <PillLink href="https://medium.com/@johana_rios/storytelling-hola-soy-joha-3a07fb20a504">
          Leer mi historia completa
        </PillLink>
        <TextLink href={LINKEDIN_URL}>Conectar en LinkedIn</TextLink>
      </PageHero>

      <Section tone="soft">
        <SectionTitle title="Tres momentos" />
        <Columns items={story} numbered />
      </Section>

      <section id="como-acompano" className="surface-inverse scroll-mt-16 lg:scroll-mt-20">
        <Container className="pt-16 pb-10 lg:pt-26 lg:pb-14">
          <SectionTitle
            title="Acompaño procesos de cambio, no soluciones mágicas."
            sub="Mi rol es ayudarte a encontrar tus propias respuestas, no imponerte las mías."
          />
          <Columns items={steps} cols={4} />
        </Container>
        <PauseLines className="text-signature/60" />
      </section>

      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <Photo
            photo="casa"
            alt="Johana Ríos en su casa, con una taza y un libro, mientras un gato descansa en la alfombra"
            className="mx-auto aspect-[9/13] max-w-md object-top"
          />
          <div>
          <blockquote className="font-display text-[1.75rem] leading-snug text-primary text-balance lg:text-4xl">
            Soy puente entre lo humano y los procesos, entre la emoción y la evidencia, entre el bienestar y los
            resultados.
          </blockquote>
            <h2 className="mt-10 mb-6 text-h3 font-normal">Formación y experiencia</h2>
            <Facts items={background} />
          </div>
        </div>
      </Section>

      <Section tone="soft">
        <SectionTitle title="Comunidades de las que soy parte" sub="Creo en aprender y crecer con otras personas." />
        <LinkRows items={communities} />
        <p className="mt-8 text-lg leading-relaxed">
          También doy charlas en eventos y comunidades de tecnología.{" "}
          <TextLink href="/servicios/talleres-charlas#charlas">Ver charlas</TextLink>
        </p>
      </Section>

      <ClosingCta
        title="¿Te gustaría que conversemos?"
        text="Una primera charla para conocernos y ver cómo puedo acompañarte."
      >
        <PillLink href="/contacto">Conversemos</PillLink>
        <TextLink href="/servicios">Ver servicios</TextLink>
      </ClosingCta>
    </SitePage>
  )
}
