/**
 * Buenas Tardes China volvió al aire, con la comunidad como dueña, el 18 de agosto de 2025.
 * Fecha y datos verificados contra buenastardeschina.com.ar.
 */
export const BTC_RELAUNCH = { year: 2025, month: 8, day: 18 }

const DAY_MS = 24 * 60 * 60 * 1000

/** Días transcurridos desde el regreso, contados con la fecha de Argentina. */
export function daysSinceRelaunch(now: Date = new Date()): number {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Argentina/Buenos_Aires",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now)
  const get = (type: string) => Number(parts.find((part) => part.type === type)?.value)
  const today = Date.UTC(get("year"), get("month") - 1, get("day"))
  const start = Date.UTC(BTC_RELAUNCH.year, BTC_RELAUNCH.month - 1, BTC_RELAUNCH.day)
  return Math.max(0, Math.round((today - start) / DAY_MS))
}
