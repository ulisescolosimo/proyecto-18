import { NextResponse } from "next/server"
import { contactoSchema, fieldErrors } from "@/lib/schemas"
import { sendMail, SEND_ERROR_MESSAGE } from "@/lib/mail"

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const parsed = contactoSchema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Hay campos para revisar.", fields: fieldErrors(parsed.error) },
      { status: 400 },
    )
  }

  const data = parsed.data
  const result = await sendMail({
    subject: `Quiero hablar: ${data.name}`,
    replyTo: data.email,
    text: [`Nombre: ${data.name}`, `Correo: ${data.email}`, "", "Proyecto:", data.description].join("\n"),
  })

  if (!result.ok) {
    return NextResponse.json({ error: SEND_ERROR_MESSAGE }, { status: 503 })
  }
  return NextResponse.json({ ok: true })
}
