import React from "react"
import Image from "next/image"
function SquareIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="8" y="8" width="44" height="44" rx="2" />
    </svg>
  )
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M30 8 C33 22, 38 27, 52 30 C38 33, 33 38, 30 52 C27 38, 22 33, 8 30 C22 27, 27 22, 30 8" />
    </svg>
  )
}

function CircleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="30" cy="30" r="22" />
    </svg>
  )
}

interface Feature {
  icon: React.ComponentType<{ className?: string }>
  title: string
  description: string
}

const features: Feature[] = [
  {
    icon: SquareIcon,
    title: "Transparencia",
    description: "Mostramos números, decisiones y errores sin maquillaje. Los participantes saben cuánto entra, cuánto sale y cómo se decide cada paso del proyecto en tiempo real.",
  },
  {
    icon: StarIcon,
    title: "Impacto",
    description: "Impulsamos obras que nacen desde la comunidad y circulan fuera del mercado tradicional, generando nuevas formas de producir, narrar y compartir cultura.",
  },
  {
    icon: CircleIcon,
    title: "Comunidad",
    description: "Las personas dejan de ser público y se convierten en participantes activos: proponen, votan, financian, difunden y sostienen los proyectos con identidad.",
  },
  {
    icon: SquareIcon,
    title: "Tecnología",
    description: "Desde orsaí Tech desarrollamos plataformas propias, datos abiertos y herramientas simples para producir y distribuir sin intermediarios innecesarios.",
  },
  {
    icon: CircleIcon,
    title: "Interacción",
    description: "El público no solo mira o escucha: conversa, pregunta, opina y modifica el proceso creativo mientras las obras todavía están naciendo en tiempo real también.",
  },
  {
    icon: StarIcon,
    title: "Diversión",
    description: "Trabajar en cultura también puede ser emocionante y divertido: celebramos los procesos y los logros compartidos en comunidad con humor y encuentros reales.",
  },
]

function FeatureCard({ feature }: { feature: Feature }) {
  const IconComponent = feature.icon
  
  return (
    <div className="group bg-cream rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 border-2 border-forest transition-all duration-300 ease-out hover:shadow-lg hover:shadow-forest/10 hover:-translate-y-0.5">
      <IconComponent className="w-10 h-10 sm:w-12 sm:h-12 text-forest mb-4 sm:mb-5 md:mb-6 transition-transform duration-300 ease-out group-hover:scale-105" />
      <h3 className="text-xl sm:text-2xl md:text-[28px] font-extrabold mb-3 sm:mb-4 leading-[100%]" style={{ fontFamily: 'Inter Tight', color: '#0B3023' }}>{feature.title}</h3>
      <p className="text-forest/70 text-sm sm:text-base leading-[130%] sm:leading-[100%]" style={{ fontFamily: 'Inter Tight' }}>{feature.description}</p>
    </div>
  )
}

export function Features() {
  return (
    <section id="seis-palabras" className="scroll-mt-20 py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-12 lg:px-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Title */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 mb-8 sm:mb-10 md:mb-12">
          <Image
            src="/images/header/P18 (2).png"
            alt="P18"
            width={56}
            height={28}
            className="h-5 sm:h-6 md:h-7 w-auto object-contain"
          />
          <h2 className="text-forest text-2xl sm:text-3xl md:text-[36px] font-bold leading-[100%]" style={{ fontFamily: 'Inter Tight' }}>
            en seis palabras
          </h2>
        </div>
        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
          {features.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  )
}
