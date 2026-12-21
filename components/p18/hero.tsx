import Link from "next/link"
import Image from "next/image"

export function Hero() {
  return (
    <section className="bg-cream min-h-[85vh] lg:h-[90vh] flex items-center justify-center px-4 sm:px-6 md:px-12 lg:px-20 py-8 sm:py-12 lg:py-0">
      <div className="max-w-5xl mx-auto text-center w-full">
        {/* Geometric Icons */}
        <div className="flex items-center justify-center mb-6 sm:mb-8 gap-2 sm:gap-0 [&_img]:transition-transform [&_img]:duration-500 [&_img]:ease-out hover:[&_img]:scale-105">
          <Image 
            src="/images/hero/Rectangle 884.png" 
            alt="" 
            width={96} 
            height={96} 
            priority
            className="w-12 h-12 sm:w-16 sm:h-16 md:w-24 md:h-24 object-contain"
          />
          <Image 
            src="/images/hero/Ellipse 2.png" 
            alt="" 
            width={96} 
            height={96} 
            priority
            className="w-12 h-12 sm:w-16 sm:h-16 md:w-24 md:h-24 object-contain"
          />
          <Image 
            src="/images/hero/Star 2.png" 
            alt="" 
            width={96} 
            height={96} 
            priority
            className="w-12 h-12 sm:w-16 sm:h-16 md:w-24 md:h-24 object-contain"
          />
        </div>

        {/* Headline */}
        <h1 className="text-[#0B2F23] font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[66px] font-bold leading-[1.08] tracking-tight mb-4 sm:mb-6 text-balance text-center px-2 sm:px-0">
          Cuando la audiencia se convierte{" "}
          <br className="hidden md:block" />
          en dueña del contenido
        </h1>

        {/* Subheadline */}
        <p className="text-[#0B2F23] font-serif text-base sm:text-lg md:text-xl lg:text-2xl font-normal leading-[1.35] max-w-3xl mx-auto mb-8 sm:mb-10 text-center px-4 sm:px-0 tracking-tight">
          Proyecto 18 transforma oyentes y espectadores en productores de un hecho artístico. Cada experiencia cultural se financia y se gobierna en comunidad.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <Link
            href="#proyectos"
            className="bg-[#2CAF87] text-forest px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold text-base sm:text-lg leading-[100%] font-serif hover:brightness-105 active:scale-[0.98] transition-all duration-300 ease-out w-full sm:w-[200px] text-center min-h-[44px] flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest shadow-sm hover:shadow-md"
          >
            Ver proyectos
          </Link>
          <Link
            href="#postular"
            className="bg-transparent border-2 border-forest text-forest px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold text-base sm:text-lg leading-[100%] font-serif hover:bg-forest hover:text-cream active:scale-[0.98] transition-all duration-300 ease-out w-full sm:w-[200px] text-center min-h-[44px] flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest whitespace-nowrap"
          >
            Postulá tu proyecto
          </Link>
        </div>
      </div>
    </section>
  )
}
