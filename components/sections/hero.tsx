import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

export function Hero() {
  return (
    <section
      id="inicio"
      className="surface-inverse relative isolate overflow-hidden pt-16 lg:pt-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-14 xl:pt-16">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* Content */}
          <div className="lg:col-span-7 order-2 lg:order-1 min-w-0">
            {/* Badges */}
            <div
              className="he-rise flex flex-wrap items-center gap-2 mb-6 lg:mb-8"
              style={{ ["--he-delay" as string]: "0ms" }}
            >
              {[
                "Liderazgo",
                "Coaching con programación neurolingüística",
                "Calidad",
                "Coaching ejecutivo y organizacional",
              ].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center px-3 py-1.5 rounded-full border border-border text-foreground/85 text-xs font-medium tracking-wide"
                >
                  {badge}
                </span>
              ))}
            </div>

            {/* Main Headline */}
            <h1
              className="he-rise font-display text-[clamp(2.5rem,1.2rem+3.6vw,4.75rem)] leading-[1.04] tracking-[-0.025em] font-light text-foreground text-balance mb-6 lg:mb-8"
              style={{ ["--he-delay" as string]: "120ms" }}
            >
              Claridad para avanzar,{" "}
              <span className="text-primary italic font-normal">consciencia para sostener el camino</span>
            </h1>

            <div
              className="he-rise lg:pl-8 lg:border-l lg:border-border"
              style={{ ["--he-delay" as string]: "240ms" }}
            >
              {/* Subheadline */}
              <p className="text-lg xl:text-xl text-foreground/90 leading-relaxed max-w-2xl mb-4 text-pretty">
                Coaching con Programación Neurolingüística para acompañarte en tus 
                procesos personales y profesionales, con un enfoque humano, consciente 
                y sostenible.
              </p>

              {/* Supporting text */}
              <p className="text-base text-muted-foreground leading-relaxed max-w-xl mb-8 text-pretty">
                Te acompaño en procesos de cambio, toma de decisiones, desarrollo 
                personal, liderazgo y trabajo en equipo. Cada camino es único, y 
                estoy aquí para recorrerlo contigo.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                <Button asChild size="lg" className="h-12 text-base px-8 group">
                  <a href="/sobre-mi#como-acompano">
                    Conocer cómo acompaño
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-12 text-base px-8 border-foreground/45 text-foreground hover:bg-foreground hover:text-background hover:border-foreground"
                >
                  <a href="/contacto">
                    Conversemos
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Image */}
          <div
            className="he-rise lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end"
            style={{ ["--he-delay" as string]: "80ms" }}
          >
            <div className="relative w-56 sm:w-72 lg:w-full lg:max-w-[360px] xl:max-w-[400px]">
              {/* Decorative arches */}
              <div
                className="absolute inset-0 translate-x-3 translate-y-3 lg:translate-x-5 lg:translate-y-5 rounded-t-full rounded-b-2xl bg-signature/15"
                aria-hidden="true"
              />
              <div
                className="absolute -inset-2.5 lg:-inset-3.5 rounded-t-full rounded-b-3xl border border-signature/60"
                aria-hidden="true"
              />

              {/* Image container */}
              <div className="relative aspect-[4/5] rounded-t-full rounded-b-2xl overflow-hidden">
                <Image
                  src="/images/johana-hero.jpg"
                  alt="Johana Ríos, coach en PNL y facilitadora de procesos de cambio"
                  width={500}
                  height={600}
                  sizes="(min-width: 1280px) 400px, (min-width: 1024px) 360px, (min-width: 640px) 288px, 224px"
                  className="object-cover object-top w-full h-full"
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        {/* Trust indicators */}
        <div className="mt-12 lg:mt-14 pt-7 border-t border-border flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-10">
          <p className="font-display italic text-lg text-primary shrink-0">
            Para quienes buscan:
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-foreground/85">
            {[
              "Claridad interior",
              "Transitar cambios",
              "Crecer con consciencia",
              "Liderar desde el ser",
              "Bienestar sostenible",
            ].map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2.5"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-signature" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
