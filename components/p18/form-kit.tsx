"use client"

import { useState, type FormEvent, type ReactNode } from "react"
import Link from "next/link"
import type { z } from "zod"
import { fieldErrors } from "@/lib/schemas"

export type FormStatus = "idle" | "sending" | "sent" | "error"

const GENERIC_ERROR = "No pudimos enviar el formulario. Revisá tu conexión y probá de nuevo."

/**
 * Valida con el mismo esquema que usa el servidor, marca los errores campo por campo
 * y envía a `endpoint`. Los checkbox viajan como booleanos.
 */
export function useFormSubmit(schema: z.ZodTypeAny, endpoint: string) {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<FormStatus>("idle")
  const [message, setMessage] = useState("")

  function fail(form: HTMLFormElement, fields: Record<string, string>, text: string) {
    setErrors(fields)
    setStatus("error")
    setMessage(text)
    const first = Object.keys(fields)[0]
    if (first) form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const values: Record<string, unknown> = Object.fromEntries(new FormData(form))
    form.querySelectorAll<HTMLInputElement>('input[type="checkbox"]').forEach((box) => {
      values[box.name] = box.checked
    })

    const parsed = schema.safeParse(values)
    if (!parsed.success) {
      const fields = fieldErrors(parsed.error)
      const count = Object.keys(fields).length
      fail(form, fields, count === 1 ? "Falta revisar un campo." : `Falta revisar ${count} campos.`)
      return
    }

    setErrors({})
    setStatus("sending")
    setMessage("")
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      })
      if (response.ok) {
        setStatus("sent")
        form.reset()
        return
      }
      const body = await response.json().catch(() => null)
      fail(form, body?.fields ?? {}, body?.error ?? GENERIC_ERROR)
    } catch {
      fail(form, {}, GENERIC_ERROR)
    }
  }

  return { errors, status, message, onSubmit }
}

export const inputClass =
  "w-full bg-cream text-forest px-4 py-3 rounded-lg min-h-[44px] placeholder:text-forest/60 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#6CE983] aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-[#FFB4A8] transition-shadow duration-200 ease-out"

/** Etiqueta + campo + mensaje de error, conectados para lectores de pantalla. */
export function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string
  label: string
  hint?: string
  error?: string
  children: (props: { id: string; name: string; "aria-invalid": boolean; "aria-describedby"?: string }) => ReactNode
}) {
  const describedBy = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(" ")
  return (
    <div>
      <label htmlFor={id} className="block text-[#6CE983] font-medium text-sm mb-2">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-cream/80 text-sm mb-2 -mt-1">
          {hint}
        </p>
      )}
      {children({ id, name: id, "aria-invalid": Boolean(error), "aria-describedby": describedBy || undefined })}
      <FieldError id={`${id}-error`} error={error} />
    </div>
  )
}

export function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null
  return (
    <p id={id} className="text-[#FFB4A8] text-sm font-medium mt-2">
      {error}
    </p>
  )
}

export function PrivacyCheckbox({ error }: { error?: string }) {
  return (
    <div>
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id="privacy"
          name="privacy"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "privacy-error" : undefined}
          className="mt-0.5 h-6 w-6 shrink-0 rounded accent-[#6CE983] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6CE983]"
        />
        <label htmlFor="privacy" className="text-cream text-sm leading-[140%]">
          Leí y acepto la{" "}
          <Link href="/privacidad" target="_blank" className="underline underline-offset-2 font-semibold hover:text-[#6CE983]">
            política de privacidad
          </Link>
          .
        </label>
      </div>
      <FieldError id="privacy-error" error={error} />
    </div>
  )
}

/** Campo trampa para bots. Fuera de la vista y del orden de tabulación. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        No completar este campo
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  )
}

export function SubmitButton({ status, children }: { status: FormStatus; children: ReactNode }) {
  return (
    <button
      type="submit"
      disabled={status === "sending"}
      className="w-full bg-[#6CE983] text-forest font-bold px-6 sm:px-8 py-3.5 sm:py-4 rounded-full hover:brightness-105 active:scale-[0.99] disabled:opacity-70 disabled:cursor-wait transition-all duration-300 ease-out min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream shadow-sm hover:shadow-md"
    >
      {status === "sending" ? "Enviando…" : children}
    </button>
  )
}

/** Avisos de envío. Siempre montado, para que el lector de pantalla los anuncie. */
export function FormMessage({ status, message, sentText }: { status: FormStatus; message: string; sentText: string }) {
  return (
    <div role="status" aria-live="polite">
      {status === "sent" && (
        <p className="bg-[#6CE983] text-forest font-semibold rounded-lg px-4 py-3">{sentText}</p>
      )}
      {status === "error" && message && (
        <p className="bg-[#FFB4A8] text-[#4A0B00] font-semibold rounded-lg px-4 py-3">{message}</p>
      )}
    </div>
  )
}
