import { NextResponse } from "next/server"
import { listaEsperaSchema, fieldErrors } from "@/lib/schemas"
import { sendMail, SEND_ERROR_MESSAGE } from "@/lib/mail"
import { SHOW_PASARON_COSAS } from "@/lib/site-config"

export async function POST(request: Request) {
  // Con la tarjeta apagada, la lista de espera no existe.
  if (!SHOW_PASARON_COSAS) {
    return NextResponse.json({ error: "No encontrado." }, { status: 404 })
  }

  const body = await request.json().catch(() => null)
  const parsed = listaEsperaSchema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Hay campos para revisar.", fields: fieldErrors(parsed.error) },
      { status: 400 },
    )
  }

  const result = await sendMail({
    subject: "Lista de espera: Pasaron Cosas",
    replyTo: parsed.data.email,
    text: `Nuevo correo en la lista de espera de Pasaron Cosas: ${parsed.data.email}\n\nAceptó la política de privacidad.`,
  })

  if (!result.ok) {
    return NextResponse.json({ error: SEND_ERROR_MESSAGE }, { status: 503 })
  }
  return NextResponse.json({ ok: true })
}
