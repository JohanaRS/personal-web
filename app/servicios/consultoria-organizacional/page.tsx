import type { Metadata } from "next"
import {
  ClosingCta,
  Columns,
  Disclosure,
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

export const metadata: Metadata = {
  title: "Consultoría Organizacional | Johana Ríos",
  description:
    "Consultoría para equipos y organizaciones. Cultura de calidad, procesos QA, adopción de IA con criterio, transformación organizacional y mejora continua.",
}

const situations = [
  "Los procesos existen, pero cada persona los entiende distinto.",
  "El equipo empezó a usar IA y nadie acordó cómo.",
  "La calidad depende de una sola persona o llega al final.",
]

const lines = [
  {
    title: "Adopción de IA con criterio",
    text: "Para integrar IA de forma responsable y alineada con la cultura del equipo.",
    includes: [
      "Diagnóstico y casos de uso con impacto real",
      "Diseño de flujos de trabajo y buenas prácticas",
      "Acuerdos de uso responsable",
      "Capacitación y mejora continua",
    ],
    result: "Un equipo que usa la IA para potenciar su trabajo, sin perder el factor humano.",
  },
  {
    title: "Cultura de calidad y procesos QA",
    text: "Para revisar, ordenar o evolucionar la forma de trabajar la calidad.",
    includes: [
      "Diagnóstico de madurez y revisión de procesos",
      "Estrategia de testing funcional y no funcional",
      "Roles, responsabilidades y acuerdos",
      "Métricas e indicadores de calidad",
    ],
    result: "Procesos más claros, menos retrabajo y una calidad más compartida.",
  },
  {
    title: "Desarrollo de talento QA junior",
    text: "Para incorporar perfiles trainee o junior con acompañamiento experto.",
    includes: [
      "Evaluación y preparación de perfiles",
      "Mentoría en testing y criterio QA",
      "Comunicación profesional y planes de crecimiento",
      "Acompañamiento durante la inserción",
    ],
    result: "Talento más preparado y con mayor capacidad de aportar al proyecto.",
  },
  {
    title: "Transformación organizacional",
    text: "Para atravesar cambios, ordenar responsabilidades y mejorar dinámicas.",
    includes: [
      "Mapeo de procesos y fricciones",
      "Definición de roles y objetivos",
      "Comunicación y coordinación entre áreas",
      "Facilitación de encuentros de trabajo",
    ],
    result: "Más claridad, mejores acuerdos y procesos que se sostienen.",
  },
]

const steps = [
  { title: "Diagnóstico", text: "Escucho al equipo y mapeo procesos y fricciones." },
  { title: "Acuerdos", text: "Definimos prioridades, roles y formas de trabajo." },
  { title: "Acompañamiento", text: "Lo ponemos en práctica y ajustamos con el equipo." },
]

export default function ConsultoriaOrganizacionalPage() {
  return (
    <SitePage>
      <PageHero
        tone="ocean"
        kicker="Consultoría para empresas"
        title={
          <>
            Equipos que trabajan <em className="text-signature">con claridad</em>, también cuando llega la IA.
          </>
        }
        lede="Ordeno con vos procesos, roles y calidad, y acompaño a las personas durante el cambio."
        after={<PauseLines className="text-signature/60" />}
      >
        <PillLink href="/contacto">Contame qué pasa en tu equipo</PillLink>
      </PageHero>

      <Section>
        <Situations title="Cuándo me llaman" items={situations} />
      </Section>

      <Section tone="soft">
        <SectionTitle title="En qué puedo ayudarte" sub="Abrí cada línea para ver qué incluye." />
        <div>
          {lines.map((line) => (
            <Disclosure key={line.title} title={line.title} text={line.text}>
              <ul className="list-disc space-y-1.5 pl-5">
                {line.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-5">
                <strong className="font-semibold text-primary">Qué cambia:</strong> {line.result}
              </p>
            </Disclosure>
          ))}
        </div>
      </Section>

      <Section>
        <SectionTitle title="Cómo trabajamos" sub="Cada propuesta se arma y se cotiza a medida." />
        <Columns items={steps} numbered />
      </Section>

      <ClosingCta title="Contame qué pasa en tu equipo." text="Con esa conversación preparo una propuesta a medida.">
        <PillLink href="/contacto">Pedir una propuesta</PillLink>
        <TextLink href={CALENDLY_URL}>Agendar una llamada</TextLink>
      </ClosingCta>
    </SitePage>
  )
}
