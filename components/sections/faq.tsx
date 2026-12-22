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
    question: "¿Qué es la PNL?",
    answer:
      "La Programación Neurolingüística trabaja sobre la forma en que interpretamos la realidad, nos comunicamos y tomamos decisiones. En coaching la uso con preguntas y ejercicios, para ampliar la mirada y generar nuevas posibilidades de acción.",
  },
  {
    question: "¿Cuánto dura un proceso?",
    answer:
      "En coaching personal recomiendo un proceso de 8 sesiones de 1 hora, y también podés hacer sesiones individuales a tu ritmo. En los demás servicios depende del objetivo, y lo definimos en el encuentro inicial.",
  },
  {
    question: "¿Las sesiones son online o presenciales?",
    answer:
      "Pueden ser online o presenciales, según disponibilidad y contexto.",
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
    <section className="bg-card py-16 lg:py-26">
      <div className="mx-auto grid max-w-[75rem] items-start gap-8 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20 lg:px-10">
        <h2 className="text-h2 font-normal text-balance">Preguntas frecuentes</h2>
        <Accordion type="single" collapsible className="w-full border-t border-foreground/25">
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.question} value={`item-${index}`} className="border-b border-foreground/25">
              <AccordionTrigger className="py-5 text-left font-display text-[1.375rem] leading-snug font-normal text-primary [&>svg]:size-5">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="max-w-[40em] text-base leading-relaxed">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
