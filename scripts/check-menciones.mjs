#!/usr/bin/env node
/**
 * Chequeo de menciones que no pueden aparecer en el sitio.
 *
 *   node scripts/check-menciones.mjs          revisa el código y los nombres de archivo
 *   node scripts/check-menciones.mjs --html   además revisa el HTML generado por `next build`
 *
 * `npm run build` lo corre con --html: si aparece una mención, el build falla
 * y no se publica nada.
 *
 * Los patrones están escritos como expresiones regulares para que este archivo
 * no contenga, textual, lo mismo que busca.
 */
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs"
import { join, relative, extname } from "node:path"
import { fileURLToPath } from "node:url"

const ROOT = join(fileURLToPath(import.meta.url), "..", "..")
const SELF = relative(ROOT, fileURLToPath(import.meta.url))

const RULES = [
  { name: "Proyecto retirado (relator)", pattern: /v[ií]ctor[\s._-]*hugo|\bvhm\b/i },
  { name: "Proyecto retirado (nombre)", pattern: /[uú]ltimo[\s._-]*mundial|\bmundial(es)?\b/i },
  { name: "Proyecto retirado (derechos)", pattern: /derechos\s+de\s+transmisi[oó]n/i },
  { name: "Lenguaje: la audiencia son participantes", pattern: /\bsoci[oa]s?\b|\binversor(es|as?)?\b/i },
]

/** Solo se controla en el HTML generado, y solo si SHOW_PASARON_COSAS no está en "true". */
const EN_PREPARACION = /pasaron\s+cosas|bercovich/i
const PREPARACION_ENCENDIDO = process.env.SHOW_PASARON_COSAS === "true"

const SKIP_DIRS = new Set(["node_modules", ".git", ".next", ".vercel", "out", "build"])
const SKIP_FILES = new Set(["package-lock.json", "pnpm-lock.yaml", SELF])
const TEXT_EXT = new Set([
  ".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".json", ".md", ".mdx",
  ".css", ".html", ".txt", ".xml", ".svg", ".yml", ".yaml", "",
])

const findings = []

function scanText(label, text) {
  text.split("\n").forEach((line, index) => {
    for (const rule of RULES) {
      const match = line.match(rule.pattern)
      if (match) findings.push(`${label}:${index + 1}  «${match[0]}»  ${rule.name}`)
    }
  })
}

function walk(dir, onFile) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    const rel = relative(ROOT, full)
    if (statSync(full).isDirectory()) {
      if (!SKIP_DIRS.has(entry)) walk(full, onFile)
    } else if (!SKIP_FILES.has(rel)) {
      onFile(full, rel)
    }
  }
}

// 1. Código fuente y nombres de archivo (incluye imágenes: se revisa el nombre).
walk(ROOT, (full, rel) => {
  for (const rule of RULES) {
    const match = rel.match(rule.pattern)
    if (match) findings.push(`${rel}  (nombre de archivo) «${match[0]}»  ${rule.name}`)
  }
  if (TEXT_EXT.has(extname(full).toLowerCase())) scanText(rel, readFileSync(full, "utf8"))
})

// 2. HTML generado por el build, sin etiquetas ni scripts: lo que lee una persona.
let htmlCount = 0
if (process.argv.includes("--html")) {
  const appDir = join(ROOT, ".next", "server", "app")
  if (!existsSync(appDir)) {
    console.error("✗ No existe .next/server/app. Corré `next build` antes de usar --html.")
    process.exit(1)
  }
  const visit = (dir) => {
    for (const entry of readdirSync(dir)) {
      const full = join(dir, entry)
      if (statSync(full).isDirectory()) visit(full)
      else if (entry.endsWith(".html")) {
        htmlCount++
        const html = readFileSync(full, "utf8")
        const meta = [...html.matchAll(/<(?:meta|img|a|input|textarea)\b[^>]*>/gi)].map((m) => m[0]).join("\n")
        const visible = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, "\n")
        scanText(`HTML ${relative(appDir, full)}`, `${visible}\n${meta}`)
        // Proyecto en preparación: apagado, no puede filtrarse ni en el HTML ni en sus datos embebidos.
        if (!PREPARACION_ENCENDIDO) {
          const leak = html.match(EN_PREPARACION)
          if (leak) findings.push(`HTML ${relative(appDir, full)}  «${leak[0]}»  Proyecto en preparación visible con la variable apagada`)
        }
      }
    }
  }
  visit(appDir)
}

if (findings.length > 0) {
  console.error(`✗ Chequeo de menciones: ${findings.length} problema(s)\n`)
  for (const finding of findings) console.error(`  ${finding}`)
  process.exit(1)
}

console.log(
  `✓ Chequeo de menciones: nada en el código${htmlCount ? ` ni en ${htmlCount} página(s) de HTML generado` : ""}.`,
)
