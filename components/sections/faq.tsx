"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "¿El coaching es terapia?",
    answer:
      "No. El coaching no es terapia, no diagnostica y no reemplaza procesos psicológicos, médicos o psiquiátricos. Es un espacio de acompañamiento orientado al presente, al futuro, al desarrollo de recursos internos, claridad y acción.",
  },
  {
    question: "¿Qué es el coaching con PNL?",
    answer:
      "Es un proceso que trabaja sobre la forma en que interpretamos la realidad, nos comunicamos con nosotros mismos y tomamos decisiones. A través de preguntas, herramientas y reflexión, buscamos ampliar la conciencia y generar nuevas posibilidades de acción.",
  },
  {
    question: "¿Cuánto dura un proceso?",
    answer:
      "Depende del objetivo y del momento de cada persona o equipo. Podemos definirlo en el encuentro inicial.",
  },
  {
    question: "¿Las sesiones son online o presenciales?",
    answer:
      "Pueden ser online y/o presenciales según disponibilidad y contexto.",
  },
  {
    question: "¿Para quién es este espacio?",
    answer:
      "Para personas, líderes o equipos que buscan claridad, foco, autoconocimiento, mejores decisiones y formas más sostenibles de avanzar.",
  },
  {
    question: "¿Cómo sé si este proceso es para mí?",
    answer:
      "Podemos tener una primera conversación para entender tu momento, tus objetivos y evaluar si este acompañamiento tiene sentido para vos.",
  },
]

export function FAQ() {
  return (
    <section className="py-section-sm lg:py-section bg-background">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-16">
        {/* Header */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <span className="text-eyebrow uppercase text-primary">
              Dudas
            </span>
            <h2 className="mt-5 text-h1 font-light text-foreground text-balance">
              Preguntas frecuentes
            </h2>
            <p className="mt-5 text-body text-muted-foreground max-w-sm text-pretty">
              Respuestas a las consultas más comunes antes de empezar.
            </p>
            <span className="mt-8 block h-px w-16 bg-warm" aria-hidden="true" />
          </div>
        </div>

        {/* Accordion */}
        <Accordion type="single" collapsible className="w-full lg:col-span-8 border-t border-primary/20">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="border-b border-primary/20"
            >
              <AccordionTrigger className="text-left font-display text-xl sm:text-2xl font-light text-foreground hover:text-primary hover:no-underline py-6 sm:py-7 data-[state=open]:text-primary [&>svg]:h-5 [&>svg]:w-5 [&>svg]:text-primary">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base sm:text-lg max-w-2xl">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

      </div>
    </section>
  )
}
