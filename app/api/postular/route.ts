import { NextResponse } from "next/server"
import { postulacionSchema, fieldErrors } from "@/lib/schemas"
import { sendMail, SEND_ERROR_MESSAGE } from "@/lib/mail"

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const parsed = postulacionSchema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Hay campos para revisar.", fields: fieldErrors(parsed.error) },
      { status: 400 },
    )
  }

  const data = parsed.data
  const result = await sendMail({
    subject: `Postulación: ${data.projectName}`,
    replyTo: data.email,
    text: [
      `Proyecto: ${data.projectName}`,
      `Categoría: ${data.category}`,
      `Correo: ${data.email}`,
      `Video pitch: ${data.videoLink || "(sin link)"}`,
      "",
      "Descripción:",
      data.description,
      "",
      "¿Ya tiene audiencia? ¿De qué tamaño y dónde?",
      data.audience,
      "",
      "¿Qué necesita para sostenerlo cada mes?",
      data.monthlyNeeds,
      "",
      "Aceptó la política de privacidad.",
    ].join("\n"),
  })

  if (!result.ok) {
    return NextResponse.json({ error: SEND_ERROR_MESSAGE }, { status: 503 })
  }
  return NextResponse.json({ ok: true })
}
