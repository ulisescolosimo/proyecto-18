import Link from "next/link"

function SquareIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="3">
      <rect x="10" y="10" width="80" height="80" rx="4" />
    </svg>
  )
}

function CircleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="3">
      <circle cx="50" cy="50" r="40" />
    </svg>
  )
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="3">
      <path d="M50 5 L50 95 M5 50 L95 50 M20 20 L80 80 M80 20 L20 80" strokeLinecap="round" />
      <path d="M50 15 C55 35, 65 45, 85 50 C65 55, 55 65, 50 85 C45 65, 35 55, 15 50 C35 45, 45 35, 50 15" />
    </svg>
  )
}

export function Hero() {
  return (
    <section className="bg-cream h-[90vh] flex items-center justify-center px-6 md:px-12 lg:px-20">
      <div className="max-w-5xl mx-auto text-center w-full">
        {/* Geometric Icons */}
        <div className="flex items-center justify-center gap-2 md:gap-4 mb-8">
          <SquareIcon className="w-16 h-16 md:w-24 md:h-24 text-forest animate-spin-slow" />
          <CircleIcon className="w-16 h-16 md:w-24 md:h-24 text-pink animate-pulse" />
          <StarIcon className="w-16 h-16 md:w-24 md:h-24 text-mint animate-spin-reverse-slow" />
        </div>

        {/* Headline */}
        <h1 className="text-forest font-serif text-4xl md:text-5xl lg:text-6xl font-normal leading-tight mb-6 text-balance">
          Cuando la audiencia se convierte{" "}
          <br className="hidden md:block" />
          en dueña del contenido
        </h1>

        {/* Subheadline */}
        <p className="text-forest/80 text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
          Proyecto 18 transforma oyentes, lectores y espectadores en productores.
          <br className="hidden md:block" />
          Cada proyecto cultural se financia y gobierna en comunidad.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="#proyectos"
            className="bg-forest text-cream px-8 py-4 rounded-full font-medium text-lg hover:bg-forest-light transition-colors w-full sm:w-auto"
          >
            Ver proyectos
          </Link>
          <Link
            href="#quienes-somos"
            className="bg-transparent border-2 border-forest text-forest px-8 py-4 rounded-full font-medium text-lg hover:bg-forest hover:text-cream transition-colors w-full sm:w-auto"
          >
            Quiénes somos
          </Link>
        </div>
      </div>
    </section>
  )
}
