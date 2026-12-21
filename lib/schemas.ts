import { z } from "zod"

/** Texto obligatorio: mismo mensaje si el campo falta o llega vacío. */
const text = (message: string) => z.string({ required_error: message, invalid_type_error: message })

const email = text("Dejanos un correo para poder responderte.")
  .trim()
  .min(1, "Dejanos un correo para poder responderte.")
  .email("Ese correo no parece válido. Revisalo: tiene que ser como nombre@dominio.com.")
  .max(200, "El correo es demasiado largo.")

const privacy = z.literal(true, {
  errorMap: () => ({ message: "Para enviar, tenés que aceptar la política de privacidad." }),
})

/** Campo trampa para bots: las personas no lo ven y queda vacío. */
const website = z.string().max(0).optional()

/** "Quiero hablar": lo mínimo para empezar una conversación. */
export const contactoSchema = z.object({
  name: text("Decinos cómo te llamás.")
    .trim()
    .min(2, "Decinos cómo te llamás.")
    .max(120, "El nombre es demasiado largo (máximo 120 caracteres)."),
  email,
  description: text("Contanos de qué se trata, aunque sea en dos líneas.")
    .trim()
    .min(10, "Contanos de qué se trata, aunque sea en dos líneas.")
    .max(2000, "La descripción es demasiado larga (máximo 2.000 caracteres)."),
  website,
})

export const listaEsperaSchema = z.object({ email, privacy, website })

export type Contacto = z.infer<typeof contactoSchema>
export type ListaEspera = z.infer<typeof listaEsperaSchema>

/** Un mensaje por campo, para mostrar al lado de cada uno. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const errors: Record<string, string> = {}
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form")
    if (!errors[key]) errors[key] = issue.message
  }
  return errors
}
