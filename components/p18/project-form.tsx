"use client"

import Link from "next/link"
import { contactoSchema } from "@/lib/schemas"
import { Field, FormMessage, Honeypot, SubmitButton, inputClass, useFormSubmit } from "@/components/p18/form-kit"

export function ProjectForm() {
  const { errors, status, message, onSubmit } = useFormSubmit(contactoSchema, "/api/contacto")

  return (
    <section id="postular" className="scroll-mt-20 bg-cream py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-12">
      <div className="max-w-xl mx-auto bg-forest rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10">
        <h2 className="text-cream font-serif text-3xl sm:text-4xl font-bold mb-3 leading-[105%]">
          Quiero <span className="text-[#6CE983]">hablar</span>
        </h2>
        <p className="text-cream/90 font-serif text-base sm:text-lg leading-[140%] mb-6 sm:mb-8">
          ¿Tenés un proyecto y una comunidad que lo banque? Dejanos tres datos y te escribimos.
        </p>

        <form className="space-y-4 sm:space-y-5 relative" onSubmit={onSubmit} noValidate>
          <Field id="name" label="Nombre" error={errors.name}>
            {(props) => <input type="text" autoComplete="name" className={inputClass} {...props} />}
          </Field>

          <Field id="email" label="Correo" error={errors.email}>
            {(props) => (
              <input type="email" autoComplete="email" placeholder="nombre@dominio.com" className={inputClass} {...props} />
            )}
          </Field>

          <Field id="description" label="Tu proyecto, en pocas líneas" error={errors.description}>
            {(props) => <textarea rows={3} className={`${inputClass} resize-none`} {...props} />}
          </Field>

          <Honeypot />

          <div className="pt-1 space-y-4">
            <SubmitButton status={status}>Quiero hablar</SubmitButton>
            <FormMessage
              status={status}
              message={message}
              sentText="¡Llegó! Te escribimos al correo que nos dejaste."
            />
            <p className="text-cream/80 text-sm leading-[140%]">
              Usamos estos datos solo para responderte.{" "}
              <Link href="/privacidad" className="underline underline-offset-2 font-semibold hover:text-[#6CE983]">
                Política de privacidad
              </Link>
              .
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}
