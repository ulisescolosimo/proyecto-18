"use client"

import { listaEsperaSchema } from "@/lib/schemas"
import { Field, FormMessage, Honeypot, PrivacyCheckbox, SubmitButton, inputClass, useFormSubmit } from "@/components/p18/form-kit"

export function WaitlistForm() {
  const { errors, status, message, onSubmit } = useFormSubmit(listaEsperaSchema, "/api/lista-espera")

  return (
    <form className="space-y-5 relative" onSubmit={onSubmit} noValidate>
      <Field id="email" label="Tu correo" error={errors.email}>
        {(props) => (
          <input type="email" autoComplete="email" placeholder="nombre@dominio.com" className={inputClass} {...props} />
        )}
      </Field>
      <PrivacyCheckbox error={errors.privacy} />
      <Honeypot />
      <SubmitButton status={status}>Sumate a la lista de espera</SubmitButton>
      <FormMessage
        status={status}
        message={message}
        sentText="¡Listo! Te anotamos. Cuando haya novedades, te escribimos."
      />
    </form>
  )
}
