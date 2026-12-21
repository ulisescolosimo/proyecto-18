import data from "@/data/transparencia.json"
import { NET_FACTOR } from "@/lib/site-config"

export interface Informe {
  /** Año y mes: "2027-01". */
  mes: string
  /** Cobrado en el mes, en bruto. Nunca se publica: se muestra el neto. */
  ingresosBrutos: number
  gastos: number
  fondoComunitario: { monto: number; destino: string }
  decisiones: string[]
}

export interface ProyectoTransparencia {
  id: string
  nombre: string
  /** Nombre del fondo comunitario del proyecto (por ejemplo, "Fondo Chino"). */
  fondoComunitario: string
  informes: Informe[]
}

export interface Transparencia {
  primerInforme: string
  moneda: string
  proyectos: ProyectoTransparencia[]
}

export const transparencia = data as Transparencia

/** Regla obligatoria: todo ingreso se publica neto (65% del bruto). */
export function aNeto(bruto: number): number {
  return bruto * NET_FACTOR
}

export function formatMonto(monto: number, moneda: string): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: moneda,
    currencyDisplay: "code",
    maximumFractionDigits: 0,
  }).format(monto)
}

const MESES = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
]

/** "2027-01" → "Enero 2027". Sin Date, para no depender de la zona horaria. */
export function formatMes(mes: string): string {
  const [anio, numero] = mes.split("-")
  const nombre = MESES[Number(numero) - 1]
  if (!nombre) return mes
  return `${nombre.charAt(0).toUpperCase()}${nombre.slice(1)} ${anio}`
}

/** Informes del más nuevo al más viejo. */
export function informesOrdenados(proyecto: ProyectoTransparencia): Informe[] {
  return [...proyecto.informes].sort((a, b) => b.mes.localeCompare(a.mes))
}
