import type { Metadata } from "next"
import {
  ClosingCta,
  Columns,
  PageHero,
  PillLink,
  Section,
  SectionTitle,
  SitePage,
  TextLink,
} from "@/components/site/primitives"
import { CALENDLY_URL } from "@/components/site/links"

export const metadata: Metadata = {
  title: "Formación y Mentoring QA | Johana Ríos",
  description:
    "Formación y mentoring para talento QA y equipos de calidad. Testing, IA aplicada a QA, habilidades de comunicación y acompañamiento profesional.",
}

const topics = [
  { title: "Fundamentos", text: "Testing funcional, mirada de riesgo y estrategia." },
  { title: "IA aplicada a QA", text: "Análisis de historias, casos de prueba y documentación, siempre con revisión humana." },
  { title: "Comunicación", text: "Reporte de hallazgos, riesgos y decisiones, y trabajo con desarrollo y producto." },
  { title: "Crecimiento", text: "Un plan a tu ritmo, con casos reales y objetivos concretos." },
]

export default function FormacionQAPage() {
  return (
    <SitePage>
      <PageHero
        tone="soft"
        kicker="Formación y mentoring QA"
        title="Crecer en calidad, con criterio propio y con IA."
        lede="Acompaño a personas y equipos de QA a desarrollar habilidades técnicas y humanas para trabajar en tecnología hoy."
      >
        <PillLink href={CALENDLY_URL}>Agendar una charla</PillLink>
      </PageHero>

      <Section>
        <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
          <div className="surface-inverse flex flex-col items-start rounded-2xl p-7 sm:p-10 lg:p-12">
            <h2 className="text-[2.125rem] leading-tight font-normal lg:text-[2.5rem]">Para profesionales</h2>
            <p className="mt-4 mb-8 max-w-[27em] text-lg leading-relaxed text-pretty">
              Estás empezando en QA o ya trabajás y querés crecer. Practicamos con situaciones que vas a encontrar en tu
              trabajo.
            </p>
            <div className="mt-auto">
              <PillLink href={CALENDLY_URL}>Quiero desarrollarme en QA</PillLink>
            </div>
          </div>
          <div className="flex flex-col items-start rounded-2xl border border-foreground/30 p-7 sm:p-10 lg:p-12">
            <h2 className="text-[2.125rem] leading-tight font-normal lg:text-[2.5rem]">Para empresas</h2>
            <p className="mt-4 mb-8 max-w-[27em] text-lg leading-relaxed text-pretty">
              Querés formar talento junior o sumar IA a tu equipo de QA sin perder calidad ni criterio.
            </p>
            <div className="mt-auto">
              <PillLink href="/contacto" variant="outline">
                Contame qué necesita tu equipo
              </PillLink>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="soft">
        <SectionTitle title="Qué se puede trabajar" sub="El programa se adapta y se cotiza a medida." />
        <Columns items={topics} cols={4} />
      </Section>

      <Section>
        <blockquote className="max-w-[26em] font-display text-[1.75rem] leading-snug text-primary text-pretty lg:text-[2.5rem]">
          La IA puede acelerar tareas, pero el valor del QA sigue estando en su criterio y en su capacidad de cuidar la
          calidad del producto.
        </blockquote>
        <p className="mt-8 max-w-measure text-lg leading-relaxed text-pretty">
          Lo digo desde mi trabajo de todos los días: como manager en una software factory, lidero procesos de calidad y la
          adopción de IA. También formé talento junior.
        </p>
      </Section>

      <ClosingCta
        title="¿Por dónde querés empezar?"
        text="Conversemos sobre tu situación actual y armamos un plan posible."
      >
        <PillLink href={CALENDLY_URL}>Agendar una charla</PillLink>
        <TextLink href="/servicios">Ver otros servicios</TextLink>
      </ClosingCta>
    </SitePage>
  )
}
