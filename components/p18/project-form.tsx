"use client"

import Image from "next/image"
import { CATEGORIES } from "@/lib/site-config"
import { postulacionSchema } from "@/lib/schemas"
import { Field, FormMessage, Honeypot, PrivacyCheckbox, SubmitButton, inputClass, useFormSubmit } from "@/components/p18/form-kit"

export function ProjectForm() {
  const { errors, status, message, onSubmit } = useFormSubmit(postulacionSchema, "/api/postular")

  return (
    <section id="postular" className="scroll-mt-20 bg-cream py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-12 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/test-p18.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-20">
        <div className="bg-forest rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 lg:p-16">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-24">
            {/* Left Content */}
            <div>
              <h2 className="text-cream font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-5 md:mb-6 lg:mb-8 text-balance">
                Postulá tu
                <br />
                <span className="text-mint">Proyecto</span>
              </h2>

              <div className="space-y-4 sm:space-y-5 lg:space-y-6 text-cream/90">
                <p className="font-['Inter_Tight'] font-normal text-base sm:text-lg lg:text-xl leading-relaxed text-balance">
                  <strong className="font-semibold">¿Tenés un proyecto cultural que querés llevar adelante?</strong>{" "}
                  Ya sea radio, audiovisual, experiencias en vivo o contenido editorial, podemos ayudarte a encontrar y potenciar la comunidad que lo sostenga y lo haga crecer.
                </p>
                <p className="font-['Inter_Tight'] font-normal text-base sm:text-lg lg:text-xl leading-relaxed text-balance">
                  Contanos quién sos y qué querés armar. Puede ser un proyecto nuevo o una comunidad que ya está andando: nosotros te ayudamos a organizarla para que llegue más lejos.
                </p>
              </div>
            </div>

            {/* Right Form */}
            <div>
              <form className="space-y-4 sm:space-y-5 relative" onSubmit={onSubmit} noValidate>
                <Field id="projectName" label="Nombre del proyecto" error={errors.projectName}>
                  {(props) => <input type="text" autoComplete="off" className={inputClass} {...props} />}
                </Field>

                <Field id="description" label="Descripción breve" error={errors.description}>
                  {(props) => <textarea rows={3} className={`${inputClass} resize-none`} {...props} />}
                </Field>

                <Field id="category" label="Categoría" error={errors.category}>
                  {(props) => (
                    <select defaultValue="" className={inputClass} {...props}>
                      <option value="" disabled>
                        Seleccionar categoría
                      </option>
                      {CATEGORIES.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  )}
                </Field>

                <Field id="audience" label="¿Ya tenés audiencia? ¿De qué tamaño y dónde?" error={errors.audience}>
                  {(props) => (
                    <textarea
                      rows={2}
                      placeholder="Por ejemplo: 4.000 oyentes por semana en YouTube"
                      className={`${inputClass} resize-none`}
                      {...props}
                    />
                  )}
                </Field>

                <Field id="monthlyNeeds" label="¿Qué necesitás para sostenerlo cada mes?" error={errors.monthlyNeeds}>
                  {(props) => (
                    <textarea
                      rows={2}
                      placeholder="Equipo, estudio, plata: lo que haga falta"
                      className={`${inputClass} resize-none`}
                      {...props}
                    />
                  )}
                </Field>

                <Field id="videoLink" label="Link a video pitch (opcional)" error={errors.videoLink}>
                  {(props) => <input type="url" placeholder="https://..." className={inputClass} {...props} />}
                </Field>

                <Field id="email" label="Correo de contacto" error={errors.email}>
                  {(props) => (
                    <input type="email" autoComplete="email" placeholder="nombre@dominio.com" className={inputClass} {...props} />
                  )}
                </Field>

                <PrivacyCheckbox error={errors.privacy} />
                <Honeypot />

                <div className="pt-2 space-y-4">
                  <SubmitButton status={status}>Enviar propuesta</SubmitButton>
                  <FormMessage
                    status={status}
                    message={message}
                    sentText="¡Llegó! Leemos todas las propuestas y te escribimos al correo que nos dejaste."
                  />
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
