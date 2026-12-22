import type { Metadata } from "next"
import {
  ClosingCta,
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
import { Photo } from "@/components/site/portrait"

export const metadata: Metadata = {
  title: "Coaching Ejecutivo y Liderazgo | Johana Ríos",
  description:
    "Coaching para profesionales y líderes. Una pausa para preguntarte quién sos en tu trabajo, quién querés ser y cómo llegar a tu próximo nivel.",
}

const situations = [
  "Liderás un equipo y querés comunicarte mejor.",
  "Asumís un rol de liderazgo por primera vez.",
  "Venís de un perfil técnico y necesitás ganar influencia.",
  "Sostenés mucha presión y no querés desgastarte.",
]

const work = [
  { term: "Autoliderazgo", detail: "Quién sos en tu trabajo, qué valorás y cómo gestionás tus emociones bajo presión." },
  { term: "Comunicación", detail: "Feedback, conversaciones difíciles y vínculos de confianza." },
  { term: "Decisiones", detail: "Prioridades, claridad de rol e influencia." },
  { term: "Próximo nivel", detail: "Objetivos profesionales convertidos en acciones concretas." },
]

export default function CoachingEjecutivoPage() {
  return (
    <SitePage>
      <PageHero
        tone="ocean"
        kicker="Coaching ejecutivo"
        title={
          <>
            Para autoliderarte y mejorar <em className="whitespace-nowrap text-signature">sin romperte</em> en el intento.
          </>
        }
        lede="Una pausa para preguntarte quién sos en tu trabajo, quién querés ser y cómo llegar a tu próximo nivel. Desde ahí, convertís tus objetivos profesionales en acciones concretas."
        media={
          <Photo
            photo="lider"
            alt="Johana Ríos sonríe con su computadora en las manos"
            priority
            className="mx-auto aspect-[5/6] max-w-md object-[50%_20%] lg:mr-0 lg:max-w-[29rem]"
          />
        }
        after={<PauseLines className="text-signature/60" />}
      >
        <PillLink href={CALENDLY_URL}>Agendar una charla</PillLink>
        <TextLink href="#proceso">Ver cómo es el proceso</TextLink>
      </PageHero>

      <Section>
        <Situations title="Puede ser para vos si…" items={situations} />
      </Section>

      <Section tone="soft">
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <h2 className="text-h2 font-normal text-balance">Qué trabajamos</h2>
          <Facts items={work} />
        </div>
      </Section>

      <Section>
        <SectionTitle
          title="Te acompaño desde la experiencia."
          sub="Trabajo como manager en una software factory, donde lidero procesos de calidad y la adopción de IA. Conozco desde adentro la presión, los plazos, las conversaciones difíciles y el desafío de equilibrar resultados con bienestar."
          className="mb-6 lg:mb-6"
        />
        <p className="max-w-measure text-lg leading-relaxed text-pretty">
          Soy coach ejecutiva certificada por la Academia de Laura Bicondoa. Integro coaching organizacional, PNL y
          neurociencia aplicada al liderazgo.
        </p>
      </Section>

      <Section id="proceso" tone="soft">
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 className="text-h2 font-normal text-balance">Un proceso a tu medida</h2>
            <p className="mt-4 mb-6 text-lg leading-relaxed text-pretty">
              Trabajamos en procesos de varias sesiones, para que los cambios lleguen a tu día a día. Contame qué querés
              lograr y te paso una propuesta.
            </p>
            <TextLink href="/contacto">Consultar por un proceso</TextLink>
          </div>
          <Facts
            items={[
              { term: "Inicio", detail: "Una primera charla para entender tu momento y tus objetivos." },
              { term: "Sesiones", detail: "Encuentros individuales de 1 hora, online o presenciales." },
              { term: "Duración", detail: "Definimos la cantidad de sesiones al comenzar, según lo que querés lograr." },
            ]}
          />
        </div>
      </Section>

      <ClosingCta
        title="Tu próximo nivel empieza con una pausa."
        text="Conversemos sobre tu momento profesional, sin compromiso."
      >
        <PillLink href={CALENDLY_URL}>Agendar una charla</PillLink>
        <TextLink href="/recursos/radar-de-liderazgo">Mirar mi liderazgo con el Radar</TextLink>
      </ClosingCta>
    </SitePage>
  )
}
