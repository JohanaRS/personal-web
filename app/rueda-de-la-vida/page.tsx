import type { Metadata } from "next"
import { LifeWheelPage } from "@/components/life-wheel/life-wheel-page"

export const metadata: Metadata = {
  title: "Rueda de la Vida | Johana Rios",
  description:
    "Herramienta interactiva de reflexión personal. Evaluá 8 áreas clave de tu vida y descubrí dónde estás hoy y dónde te gustaría estar.",
  openGraph: {
    title: "Rueda de la Vida | Johana Rios",
    description:
      "Herramienta interactiva de reflexión personal para evaluar las áreas clave de tu vida.",
    type: "website",
  },
}

export default function RuedaDeLaVidaPage() {
  return <LifeWheelPage />
}
