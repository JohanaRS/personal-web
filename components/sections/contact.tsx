"use client"

import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { CALENDLY_URL, EMAIL, INSTAGRAM_URL, LINKEDIN_URL, WHATSAPP_URL } from "@/components/site/links"

const channels = [
  { label: "WhatsApp", value: "+598 98 493 203", href: WHATSAPP_URL },
  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { label: "LinkedIn", value: "johana-rios", href: LINKEDIN_URL },
  { label: "Instagram", value: "@joharios.coach", href: INSTAGRAM_URL },
]

const fieldClass =
  "w-full min-w-0 rounded-lg border border-input bg-background px-4 py-3 text-base text-foreground transition-colors placeholder:text-muted-foreground hover:border-primary focus:border-primary focus:outline-2 focus:outline-offset-1 focus:outline-ring"

const contactReasons = [
  "Coaching personal",
  "Coaching ejecutivo",
  "Consultoría para equipos o empresas",
  "Charla para un evento o comunidad",
  "Taller para un equipo",
  "Formación y mentoring QA",
  "Otra consulta",
]

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    reason: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError("")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error("Error al enviar el mensaje")
      }

      setIsSubmitted(true)
      setFormData({ name: "", email: "", reason: "", message: "" })
    } catch {
      setError("Hubo un error al enviar el mensaje. Por favor, intentá de nuevo.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="pb-16 lg:pb-26">
      <div className="mx-auto grid max-w-[75rem] items-start gap-6 px-5 sm:px-8 lg:grid-cols-[2fr_3fr] lg:px-10">
        <div>
          {/* Agenda */}
          <div className="surface-inverse rounded-2xl p-7 sm:p-10">
            <h2 className="text-[2.125rem] leading-tight font-normal">Agendá una charla</h2>
            <p className="mt-3 mb-7 text-lg leading-relaxed text-pretty">
              Elegí el día y la hora que te queden mejor.
            </p>
            <Button asChild size="lg" className="h-12 px-7 text-base">
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                Ver horarios
                <span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
            </Button>
          </div>

          {/* Canales */}
          <dl className="mt-8">
            {channels.map((channel) => (
              <div key={channel.label} className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-foreground/25 py-3.5">
                <dt className="font-display text-xl leading-snug text-primary">{channel.label}</dt>
                <dd className="min-w-0">
                  <a
                    href={channel.href}
                    {...(channel.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="rounded-sm underline decoration-1 underline-offset-4 [overflow-wrap:anywhere] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    {channel.value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Formulario */}
        <div className="min-w-0 rounded-2xl border border-foreground/30 p-6 sm:p-10">
          <h2 className="text-[2.125rem] leading-tight font-normal">Escribime</h2>
          {!isSubmitted && (
            <p className="mt-3 mb-7 text-lg leading-relaxed">Contame un poco sobre vos y qué te gustaría trabajar.</p>
          )}

            {isSubmitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 animate-in zoom-in-50 duration-300">
                  <svg
                    className="w-8 h-8 text-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="mb-2 text-h3 font-normal">
                  ¡Mensaje enviado!
                </h3>
                <p className="text-muted-foreground">
                  Gracias por escribirme. Te respondo a la brevedad.
                </p>
                <Button
                  variant="outline"
                  className="mt-6"
                  onClick={() => setIsSubmitted(false)}
                >
                  Enviar otro mensaje
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Nombre
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className={fieldClass}
                      placeholder="Tu nombre"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className={fieldClass}
                      placeholder="tu@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-reason"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    ¿Sobre qué querés conversar?
                  </label>
                  <select
                    id="contact-reason"
                    required
                    value={formData.reason}
                    onChange={(e) =>
                      setFormData({ ...formData, reason: e.target.value })
                    }
                    className={fieldClass}
                  >
                    <option value="">Seleccioná una opción</option>
                    {contactReasons.map((reason) => (
                      <option key={reason} value={reason}>
                        {reason}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    ¿Qué te gustaría trabajar?
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className={`${fieldClass} resize-y`}
                    placeholder="Contame un poco sobre tu situación actual y en qué te gustaría que te acompañe..."
                  />
                </div>

                {error && (
                  <p className="rounded-lg border border-warm bg-[color-mix(in_oklab,var(--brand-ivory)_80%,var(--brand-warm))] px-4 py-2.5 text-sm" role="alert">
                    {error}
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="h-12 w-full text-base sm:w-fit sm:px-8"
                >
                  {isSubmitting ? (
                    "Enviando..."
                  ) : (
                    "Enviar mensaje"
                  )}
                </Button>
              </form>
            )}
          </div>
      </div>
    </section>
  )
}
