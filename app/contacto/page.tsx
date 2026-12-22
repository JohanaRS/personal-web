import type { Metadata } from "next"
import { Contact } from "@/components/sections/contact"
import { FAQ } from "@/components/sections/faq"
import { Photo } from "@/components/site/portrait"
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
        media={
          <Photo
            photo="contacto"
            alt="Johana Ríos con una taza en la mano, mirando a cámara"
            priority
            className="mx-auto aspect-[4/3] max-w-xl object-[60%_30%] lg:mr-0"
          />
        }
      />
      <Contact />
      <FAQ />
    </SitePage>
  )
}
