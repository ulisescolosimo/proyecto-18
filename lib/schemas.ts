import { z } from "zod"
import { CATEGORIES } from "@/lib/site-config"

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

export const postulacionSchema = z.object({
  projectName: text("Contanos cómo se llama el proyecto.")
    .trim()
    .min(2, "Contanos cómo se llama el proyecto.")
    .max(120, "El nombre es demasiado largo (máximo 120 caracteres)."),
  description: text("Contanos un poco más: al menos un par de frases sobre el proyecto.")
    .trim()
    .min(20, "Contanos un poco más: al menos un par de frases sobre el proyecto.")
    .max(2000, "La descripción es demasiado larga (máximo 2.000 caracteres)."),
  category: z.enum(CATEGORIES, {
    errorMap: () => ({ message: "Elegí una categoría." }),
  }),
  audience: text("Contanos si ya tenés audiencia. Si todavía no, poné “todavía no”.")
    .trim()
    .min(2, "Contanos si ya tenés audiencia. Si todavía no, poné “todavía no”.")
    .max(1000, "La respuesta es demasiado larga (máximo 1.000 caracteres)."),
  monthlyNeeds: text("Contanos qué necesitás cada mes, aunque sea aproximado.")
    .trim()
    .min(2, "Contanos qué necesitás cada mes, aunque sea aproximado.")
    .max(1000, "La respuesta es demasiado larga (máximo 1.000 caracteres)."),
  videoLink: z
    .string()
    .trim()
    .max(500, "El link es demasiado largo.")
    .refine((value) => value === "" || /^https?:\/\/\S+\.\S+/.test(value), {
      message: "El link tiene que empezar con https:// (o dejalo vacío).",
    })
    .default(""),
  email,
  privacy,
  website,
})

export const listaEsperaSchema = z.object({ email, privacy, website })

export type Postulacion = z.infer<typeof postulacionSchema>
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
