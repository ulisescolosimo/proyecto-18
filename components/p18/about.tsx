import Image from "next/image"

export function About() {
  return (
    <section id="quienes-somos" className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-12 lg:px-20 relative overflow-hidden min-h-screen flex items-center justify-center scroll-mt-20" style={{ backgroundColor: '#6CE983' }}>
      {/* Star Decoration */}
      <div className="absolute -bottom-20 -right-20 w-48 h-48 sm:w-64 sm:h-64 md:w-96 md:h-96 opacity-20">
        <Image
          src="/images/quienes-somos/Group 3.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row gap-14 sm:gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="flex-[3] w-full">
            <p className="text-forest text-lg sm:text-xl md:text-2xl font-medium leading-[100%] mb-3 sm:mb-4" style={{ fontFamily: 'Inter Tight' }}>
              Quiénes somos
            </p>
            
            <h2 className="text-forest text-2xl sm:text-3xl md:text-[36px] leading-[100%] mb-6 sm:mb-8 text-balance font-bold" style={{ fontFamily: 'Inter Tight' }}>
              Proyecto 18 es un laboratorio vivo de Orsai Tech donde las comunidades no solo se mezclan: se organizan, crean y logran cosas juntas.
            </h2>

            <div className="space-y-4 sm:space-y-5 md:space-y-6 text-forest">
              <p className="text-base sm:text-lg md:text-[20px] font-normal leading-[140%] text-balance" style={{ fontFamily: 'Inter Tight' }}>
                Estamos cambiando la forma en que se financian y producen contenidos audiovisuales, radiales y experiencias culturales. ¿Cómo?{" "}
                <span className="font-bold">Ponemos a la audiencia en el centro del proceso.</span>
              </p>
              
              <p className="text-base sm:text-lg md:text-[20px] font-normal leading-[140%] text-balance" style={{ fontFamily: 'Inter Tight' }}>
                Construimos sistemas transparentes para que los creadores puedan trabajar con libertad, acompañados directamente por las personas que creen en sus ideas. Cada proyecto conserva su identidad mientras desarrolla un vínculo sostenible con su comunidad.
              </p>
              
              <p className="text-base sm:text-lg md:text-[20px] font-normal leading-[140%] text-balance" style={{ fontFamily: 'Inter Tight' }}>
                Desde documentales hasta programas de radio, desde eventos en vivo hasta libros:{" "}
                <span className="font-bold">ayudamos a que los proyectos culturales encuentren su público, crezcan con él y se vuelvan posibles.</span>
              </p>
            </div>
          </div>

          {/* Right Content - Founders Card */}
          <div className="flex-[2] flex flex-col items-center w-full">
            <div className="bg-forest rounded-2xl pt-14 sm:pt-16 pb-5 sm:pb-6 md:pt-20 md:pb-8 px-5 sm:px-6 md:px-8 text-center max-w-sm relative w-full shadow-lg shadow-forest/25 transition-shadow duration-300 hover:shadow-xl hover:shadow-forest/30">
              <div className="flex -space-x-2 justify-center absolute -top-8 left-1/2 transform -translate-x-1/2">
                <div className="relative w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full overflow-hidden border-2 border-white z-10">
                  <Image
                    src="/images/quienes-somos/7e5560fdb2e374dd1941cdd49565ac2de449ad20.png"
                    alt="Hernán Casciari"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full overflow-hidden border-2 border-white z-0">
                  <Image
                    src="/images/quienes-somos/0670dbca0ee665c0fdf0b31a4c1273cc40c4c24a.jpg"
                    alt="Walter Gammarota"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <p className="text-white text-lg sm:text-xl md:text-[24px] leading-[130%] sm:leading-[32px] text-center" style={{ fontFamily: 'Inter Tight', letterSpacing: '-0.01em' }}>
                Una idea de <span className="font-bold">Hernán Casciari</span>
                <br />
                y <span className="font-bold">Walter Gammarota</span>
              </p>
            </div>

            <div className="mt-6 sm:mt-8 w-full max-w-sm mx-auto flex justify-center">
              <Image
                src="/images/quienes-somos/Orsai Tech.png"
                alt="Orsai Tech"
                width={180}
                height={60}
                className="h-auto w-32 sm:w-40 md:w-[180px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
