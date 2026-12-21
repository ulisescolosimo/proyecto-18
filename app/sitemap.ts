import type { MetadataRoute } from "next"
import { SITE_URL, SHOW_PASARON_COSAS } from "@/lib/site-config"

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/privacidad", ...(SHOW_PASARON_COSAS ? ["/lista-de-espera"] : [])]
  return paths.map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: path === "/" ? "weekly" : "yearly",
    priority: path === "/" ? 1 : 0.3,
  }))
}
