import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/p18/header"
import { Footer } from "@/components/p18/footer"

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Qué datos pide Proyecto 18 en sus formularios y para qué los usa.",
  alternates: { canonical: "/privacidad" },
}

export default function PrivacidadPage() {
  return (
    <main className="min-h-screen bg-cream">
      <Header />
      <article className="px-4 sm:px-6 md:px-12 lg:px-20 py-12 sm:py-16 md:py-20">
        <div className="max-w-2xl mx-auto font-serif text-forest">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[105%] mb-8">Política de privacidad</h1>

          <div className="space-y-8 text-base sm:text-lg leading-[150%]">
            <section>
              <h2 className="text-xl sm:text-2xl font-bold mb-2">Qué datos te pedimos</h2>
              <p>
                Solo los que escribís en nuestros formularios. Si postulás un proyecto: el nombre del proyecto, su
                descripción, la categoría, lo que nos cuentes de tu audiencia y de lo que necesitás, el link a tu video
                (si lo sumás) y tu correo. Si te anotás en una lista de espera: tu correo.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-bold mb-2">Para qué los usamos</h2>
              <p>
                Para leer tu propuesta y responderte, o para avisarte novedades del proyecto en el que te anotaste. Para
                nada más. No vendemos ni cedemos tus datos.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-bold mb-2">Quién los recibe</h2>
              <p>
                El equipo de Proyecto 18, en Orsai Tech. Los formularios nos llegan por correo electrónico, a través de
                un proveedor de envío de mails.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-bold mb-2">Estadísticas del sitio</h2>
              <p>
                Medimos las visitas con Vercel Analytics, que cuenta páginas vistas de forma agregada y sin cookies.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-bold mb-2">Si querés que borremos tus datos</h2>
              <p>
                Respondé cualquier correo que te hayamos mandado y los borramos. Si nunca te escribimos, pedilo desde el{" "}
                <Link href="/#postular" className="underline underline-offset-2 font-semibold">
                  formulario
                </Link>
                .
              </p>
            </section>
          </div>
        </div>
      </article>
      <Footer />
    </main>
  )
}
