/**
 * Configuración editable del sitio. Lo que está acá se cambia sin tocar el layout.
 */

export const SITE_URL = "https://www.proyecto18.org"

/**
 * Tarjeta de "Pasaron Cosas" y su lista de espera.
 * Apagada por defecto. Se enciende con la variable de entorno
 * SHOW_PASARON_COSAS=true (en Vercel: Settings › Environment Variables, y redeploy).
 * No encender hasta que Walter lo confirme.
 */
export const SHOW_PASARON_COSAS = process.env.SHOW_PASARON_COSAS === "true"

/**
 * Crédito del pie. Para cambiar la autoría o sacar el logo, se edita solo esto.
 * `logo: null` muestra únicamente el texto.
 */
export const FOOTER_CREDIT: {
  text: string
  logo: { src: string; alt: string } | null
} = {
  text: "UNA PRODUCCIÓN DE",
  logo: { src: "/images/footer/Orsai Tech (1).png", alt: "Orsai Tech" },
}

/** Regla de valores netos: neto = bruto − 14% de impuestos − 21% de IVA directo. */
export const TAX_RATE = 0.14
export const VAT_RATE = 0.21
export const NET_FACTOR = 1 - TAX_RATE - VAT_RATE // 0.65

export const CATEGORIES = [
  "Radio",
  "Audiovisual",
  "Editorial",
  "Experiencia en vivo",
  "Podcast",
  "Otro",
] as const
