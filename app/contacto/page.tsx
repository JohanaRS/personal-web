import type { Metadata } from "next"
import { Contact } from "@/components/sections/contact"
import { FAQ } from "@/components/sections/faq"
import { PageHero, SitePage } from "@/components/site/primitives"

export const metadata: Metadata = {
  title: "Contacto | Johana Ríos",
  description: "Escribime o agendá una conversación. El primer paso para trabajar juntos es conocernos.",
}

export default function ContactoPage() {
  return (
    <SitePage>
      <PageHero
        kicker="Contacto"
        title="El primer paso es conversar."
        lede="Una primera charla para conocernos, sin compromiso. Elegí un horario o escribime."
      />
      <Contact />
      <FAQ />
    </SitePage>
  )
}
