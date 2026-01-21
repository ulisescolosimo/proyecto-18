import React from "react"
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
    description: "Seguimiento de fondos en tiempo real. Auditoría abierta para todos los socios. Seguimiento de fondos en tiempo real. Auditoría abierta para todos los socios.",
  },
  {
    icon: StarIcon,
    title: "Impacto cultural",
    description: "Seguimiento de fondos en tiempo real. Auditoría abierta para todos los socios. Seguimiento de fondos en tiempo real. Auditoría abierta para todos los socios.",
  },
  {
    icon: CircleIcon,
    title: "Comunidad",
    description: "Seguimiento de fondos en tiempo real. Auditoría abierta para todos los socios. Seguimiento de fondos en tiempo real. Auditoría abierta para todos los socios.",
  },
  {
    icon: SquareIcon,
    title: "Tecnología",
    description: "Seguimiento de fondos en tiempo real. Auditoría abierta para todos los socios. Seguimiento de fondos en tiempo real. Auditoría abierta para todos los socios.",
  },
  {
    icon: CircleIcon,
    title: "Interacción",
    description: "Seguimiento de fondos en tiempo real. Auditoría abierta para todos los socios. Seguimiento de fondos en tiempo real. Auditoría abierta para todos los socios.",
  },
  {
    icon: StarIcon,
    title: "Diversión",
    description: "Seguimiento de fondos en tiempo real. Auditoría abierta para todos los socios. Seguimiento de fondos en tiempo real. Auditoría abierta para todos los socios.",
  },
]

function FeatureCard({ feature }: { feature: Feature }) {
  const IconComponent = feature.icon
  
  return (
    <div className="bg-cream border border-forest/20 rounded-2xl p-6 md:p-8">
      <IconComponent className="w-12 h-12 text-forest mb-6" />
      <h3 className="text-forest font-serif text-xl md:text-2xl font-bold mb-4">{feature.title}</h3>
      <p className="text-forest/70 text-sm leading-relaxed">{feature.description}</p>
    </div>
  )
}

export function Features() {
  return (
    <section id="transparencia" className="bg-cream py-16 md:py-24 px-6 md:px-12 lg:px-20 relative overflow-hidden">
      {/* Decorative wavy pattern at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-48 opacity-30 pointer-events-none">
        <svg
          viewBox="0 0 1200 200"
          className="w-full h-full"
          preserveAspectRatio="xMidYMax slice"
        >
          <path
            d="M-50 50 Q100 0, 200 80 T400 50 T600 100 T800 30 T1000 80 T1250 50"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-mint"
          />
          <path
            d="M-50 100 Q150 50, 300 130 T500 100 T700 150 T900 80 T1100 130 T1250 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-mint"
          />
          <path
            d="M-50 150 Q100 100, 250 180 T450 150 T650 200 T850 130 T1050 180 T1250 150"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-mint"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  )
}
