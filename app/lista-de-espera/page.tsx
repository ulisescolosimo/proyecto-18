import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Header } from "@/components/p18/header"
import { Footer } from "@/components/p18/footer"
import { WaitlistForm } from "@/components/p18/waitlist-form"
import { SHOW_PASARON_COSAS } from "@/lib/site-config"

// Con la tarjeta apagada no se publica ni el título: la página responde 404 sin nombrar el proyecto.
export function generateMetadata(): Metadata {
  if (!SHOW_PASARON_COSAS) return {}
  return {
    title: "Lista de espera de Pasaron Cosas",
    description: "Dejanos tu correo y te avisamos cuando haya novedades del proyecto. Sin pagos ni compromiso.",
    alternates: { canonical: "/lista-de-espera" },
  }
}

export default function ListaDeEsperaPage() {
  // Apagada por defecto: sin SHOW_PASARON_COSAS=true, esta página no existe.
  if (!SHOW_PASARON_COSAS) notFound()

  return (
    <main className="min-h-screen bg-cream">
      <Header />
      <section className="px-4 sm:px-6 md:px-12 lg:px-20 py-12 sm:py-16 md:py-20">
        <div className="max-w-xl mx-auto bg-forest rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 font-serif">
          <p className="inline-block bg-cream text-forest rounded-full px-4 py-1.5 text-sm font-medium mb-5">En preparación</p>
          <h1 className="text-cream text-3xl sm:text-4xl font-bold leading-[105%] mb-4">Pasaron Cosas</h1>
          <p className="text-cream/90 text-base sm:text-lg leading-[140%] mb-8">
            Todavía no hay nada para pagar ni para firmar. Dejanos tu correo y te avisamos cuando haya novedades.
          </p>
          <WaitlistForm />
        </div>
      </section>
      <Footer />
    </main>
  )
}
