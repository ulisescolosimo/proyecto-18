/**
 * Envío de avisos por mail, sin dependencias: usa la API HTTP de Resend.
 *
 * Variables de entorno (en Vercel: Settings › Environment Variables):
 * - CONTACT_TO_EMAIL: a dónde llegan las postulaciones y la lista de espera.
 * - CONTACT_FROM_EMAIL: remitente, de un dominio verificado en Resend.
 * - RESEND_API_KEY: clave de la API.
 *
 * Si falta alguna, no se envía nada y el formulario avisa que no pudo enviar.
 */

export type MailResult = { ok: true } | { ok: false; reason: "not_configured" | "send_failed" }

export async function sendMail(message: {
  subject: string
  text: string
  replyTo?: string
}): Promise<MailResult> {
  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL
  const from = process.env.CONTACT_FROM_EMAIL

  if (!apiKey || !to || !from) {
    console.error("[mail] Faltan variables de entorno: RESEND_API_KEY, CONTACT_TO_EMAIL o CONTACT_FROM_EMAIL.")
    return { ok: false, reason: "not_configured" }
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: to.split(",").map((address) => address.trim()),
        subject: message.subject,
        text: message.text,
        reply_to: message.replyTo,
      }),
    })
    if (!response.ok) {
      console.error(`[mail] Resend respondió ${response.status}.`)
      return { ok: false, reason: "send_failed" }
    }
    return { ok: true }
  } catch (error) {
    console.error("[mail] No se pudo conectar con Resend.", error)
    return { ok: false, reason: "send_failed" }
  }
}

export const SEND_ERROR_MESSAGE =
  "No pudimos enviar el formulario. No es culpa tuya: probá de nuevo en un rato."
