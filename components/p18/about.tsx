import Image from "next/image"

function StarDecoration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" stroke="currentColor" strokeWidth="4">
      <path d="M100 20 C110 70, 130 90, 180 100 C130 110, 110 130, 100 180 C90 130, 70 110, 20 100 C70 90, 90 70, 100 20" />
    </svg>
  )
}

export function About() {
  return (
    <section id="quienes-somos" className="bg-mint py-16 md:py-24 px-6 md:px-12 lg:px-20 relative overflow-hidden">
      {/* Star Decoration */}
      <StarDecoration className="absolute -bottom-20 -right-20 w-64 h-64 md:w-96 md:h-96 text-forest/20" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <p className="text-forest/70 text-sm font-medium mb-4">Quienes <span className="font-bold">somos</span></p>
            
            <h2 className="text-forest font-serif text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-8">
              <span className="font-bold">Proyecto 18</span> es un ecosistema de{" "}
              <span className="font-serif italic font-normal">Orsai Tech</span>{" "}
              donde las comunidades se crean, se organizan y cumplen objetivos.
            </h2>

            <div className="space-y-6 text-forest/90">
              <p>
                <strong>Transformamos la manera en que se financian y producen contenidos</strong>{" "}
                audiovisuales, radiales, editoriales y experiencias culturales.
              </p>
              
              <p>
                Creamos sistemas transparentes donde los creadores pueden desarrollar sus proyectos con el apoyo directo de quienes los valoran.{" "}
                <strong>Cada proyecto mantiene su independencia creativa mientras construye una relación sostenible con su audiencia.</strong>
              </p>
              
              <p>
                Desde producciones audiovisuales hasta programas de radio, desde experiencias en vivo hasta contenido editorial:{" "}
                <strong>ayudamos a que los proyectos culturales encuentren y potencien su comunidad para alcanzar la sustentabilidad y el crecimiento.</strong>
              </p>
            </div>
          </div>

          {/* Right Content - Founders Card */}
          <div className="flex flex-col items-center lg:items-end">
            <div className="bg-forest rounded-2xl p-6 md:p-8 text-center max-w-sm">
              <div className="flex justify-center gap-4 mb-4">
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden bg-forest-light">
                  <Image
                    src="/images/founder-1.jpg"
                    alt="Hernán Casciari"
                    width={96}
                    height={96}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden bg-forest-light">
                  <Image
                    src="/images/founder-2.jpg"
                    alt="Walter Gammarota"
                    width={96}
                    height={96}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <p className="text-cream text-lg">
                Una idea de <span className="text-mint font-semibold">Hernán Casciari</span>
                <br />
                y <span className="text-mint font-semibold">Walter Gammarota</span>
              </p>
            </div>

            <div className="mt-8 text-center lg:text-right">
              <p className="text-forest font-serif text-3xl md:text-4xl">
                <span className="italic">Orsai</span> <span className="font-normal">Tech</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
