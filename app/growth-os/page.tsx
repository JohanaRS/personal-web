import type { Metadata } from "next"
import { GrowthOsAccessButton } from "@/components/growth-os/access-button"
import { audiences, journey } from "@/components/growth-os/content"
import { PauseLines } from "@/components/site/pause-lines"
import {
  ClosingCta,
  Columns,
  Facts,
  PageHero,
  Section,
  SectionTitle,
  SitePage,
  TextLink,
} from "@/components/site/primitives"

export const metadata: Metadata = {
  title: "Growth OS | Johana Ríos",
  description:
    "De tus ideas a acciones con sentido. Organizá ideas, definí objetivos y prioridades, transformalos en metas medibles con indicadores, planificá acciones y visualizá tus avances.",
  alternates: { canonical: "/growth-os" },
  openGraph: {
    title: "Growth OS | Johana Ríos",
    description: "De tus ideas a acciones con sentido.",
    url: "/growth-os",
    siteName: "Johana Ríos",
    type: "website",
  },
}

const steps = journey.map(({ title, description }) => ({ title, text: description }))
const people = audiences.map(({ title, description }) => ({ title, text: description }))

export default function GrowthOsPage() {
  return (
    <SitePage>
      <PageHero
        kicker="Growth OS, versión piloto"
        title="De tus ideas a acciones con sentido."
        lede="Una herramienta para ordenar lo que tenés en mente, definir hacia dónde querés ir y transformar tus objetivos en metas, indicadores y acciones concretas."
        after={<PauseLines className="text-primary/45" />}
      >
        <GrowthOsAccessButton className="h-12 px-7 text-base" />
        <TextLink href="#recorrido">Ver el recorrido</TextLink>
      </PageHero>

      <Section id="recorrido">
        <SectionTitle title="Un recorrido claro, de la idea al avance" />
        <Columns items={steps} numbered />
      </Section>

      <Section tone="ocean">
        <SectionTitle title="Para quienes quieren avanzar con intención" />
        <Columns items={people} cols={4} />
      </Section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <h2 className="text-h2 font-normal text-balance">Dos formas de usarlo</h2>
          <Facts
            items={[
              {
                term: "Individual",
                detail: "Un espacio propio para pensar, decidir y dar seguimiento a lo que te proponés.",
              },
              {
                term: "En coaching",
                detail:
                  "Un apoyo para llevar lo trabajado en sesión a objetivos, metas y acciones concretas entre encuentro y encuentro.",
              },
            ]}
          />
        </div>
      </Section>

      <ClosingCta
        title="Tus objetivos merecen un lugar donde crecer."
        text="Growth OS está en versión piloto: se construye y mejora junto a quienes ya la usan."
      >
        <GrowthOsAccessButton className="h-12 px-7 text-base" />
        <TextLink href="/contacto">Tengo una consulta</TextLink>
      </ClosingCta>
    </SitePage>
  )
}
