import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroWheel } from "@/components/life-wheel/hero-wheel"
import { LifeWheel } from "@/components/life-wheel/life-wheel"
import { CALENDLY_URL } from "@/components/site/links"
import { ClosingCta, Container, PageHero, PillLink, TextLink } from "@/components/site/primitives"

export function LifeWheelPage() {
  return (
    <>
      <Header />
      <main className="theme-human-evolution he-editorial min-h-screen pt-16 lg:pt-20">
        <PageHero
          kicker="Recurso gratuito"
          title="Rueda de la Vida"
          lede="Mirá ocho áreas de tu vida: salud, desarrollo personal, relaciones, amor, carrera, finanzas, tiempo libre y entorno. Descubrí en cuáles te sentís bien y cuáles necesitan más atención."
          media={
            <figure className="mx-auto w-full max-w-[20rem]">
              <HeroWheel />
              <figcaption className="mt-3 text-center text-sm text-muted-foreground">Ejemplo de una rueda completa</figcaption>
            </figure>
          }
        />
        <section className="he-tool bg-card py-10 lg:py-16">
          <Container>
            <LifeWheel />
          </Container>
        </section>
        <ClosingCta
          title="Más que una autoevaluación"
          text="Tu rueda puede ser el punto de partida de un proceso de coaching: para entender los patrones que ves y pasar a acciones alineadas con tus objetivos."
        >
          <PillLink href={CALENDLY_URL}>Agendar una charla</PillLink>
          <TextLink href="/recursos">Ver otros recursos</TextLink>
        </ClosingCta>
      </main>
      <Footer />
    </>
  )
}
