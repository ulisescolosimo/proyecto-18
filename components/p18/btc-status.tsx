import Link from "next/link"
import { daysSinceRelaunch } from "@/lib/btc"

const story = [
  {
    when: "Antes",
    what: "Siete años al aire. Un día, alguien decidió levantarlo.",
  },
  {
    when: "18 de agosto de 2025",
    what: "Vuelve, pero con otra dueña: su comunidad. Quien aporta, decide.",
  },
  {
    when: "Siete días después",
    what: "Ya son 3.000 participantes sosteniendo el programa.",
  },
  {
    when: "Hoy",
    what: "Segundo año al aire. Sale de lunes a viernes de 6 a 8 y lo retransmiten más de 30 radios de todo el país.",
  },
]

export function BtcStatus() {
  const days = daysSinceRelaunch()
  const formattedDays = new Intl.NumberFormat("es-AR").format(days)

  return (
    <section id="como-viene-btc" className="bg-cream py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-12 lg:px-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto font-serif">
        <div className="bg-forest rounded-2xl sm:rounded-3xl p-6 sm:p-10 md:p-14 grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-10 lg:gap-16 items-center">
          <div>
            <p className="text-[#6CE983] text-sm sm:text-base font-bold tracking-wider uppercase mb-4">
              Cómo viene Buenas Tardes China
            </p>
            <h2 className="text-cream font-bold leading-[95%] tracking-tight">
              <span className="block text-[#6CE983] text-7xl sm:text-8xl md:text-[140px] leading-[85%]">{formattedDays}</span>
              <span className="block text-3xl sm:text-4xl md:text-5xl mt-3">días después, sigue al aire.</span>
            </h2>
            <p className="text-cream/80 text-base sm:text-lg leading-[140%] mt-6 max-w-md">
              Lo levantaron de la radio. La comunidad lo trajo de vuelta y lo sostiene desde entonces, todas las mañanas.
            </p>
            <Link
              href="https://www.buenastardeschina.com.ar/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-[#F6F0E0] text-[#0B3023] px-6 py-3 rounded-full font-bold text-sm sm:text-base leading-[100%] hover:shadow-md active:scale-[0.98] transition-all duration-300 ease-out min-h-[44px] mt-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
            >
              Ver el proyecto
            </Link>
          </div>

          <ol className="border-l-2 border-[#6CE983]/50">
            {story.map((step, index) => (
              <li key={step.when} className={`relative pl-6 sm:pl-8 ${index < story.length - 1 ? "pb-7 sm:pb-9" : ""}`}>
                <span aria-hidden="true" className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full bg-[#6CE983]" />
                <p className="text-[#6CE983] text-sm sm:text-base font-bold mb-1">{step.when}</p>
                <p className="text-cream text-lg sm:text-xl md:text-2xl leading-[125%]">{step.what}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
