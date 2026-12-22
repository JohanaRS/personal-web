import type { Metadata } from "next"
import { LifeWheelPage } from "@/components/life-wheel/life-wheel-page"

export const metadata: Metadata = {
  title: "Rueda de la Vida | Johana Ríos",
  description: "Herramienta interactiva de reflexión personal. Evaluá 8 áreas clave de tu vida y descubrí dónde estás hoy y dónde te gustaría estar.",
}

export default function RuedaDeLaVidaPage() {
  return <LifeWheelPage />
}
