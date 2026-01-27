import Link from "next/link"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-forest py-10 sm:py-12 md:py-16 px-4 sm:px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 sm:gap-10">
          {/* Logo Section */}
          <div>
            <Link href="/" className="flex flex-col">
              <span className="text-cream font-serif text-3xl sm:text-4xl md:text-5xl font-normal">
                <span className="italic">P</span>18
              </span>
              <span className="text-cream/70 text-[10px] sm:text-xs tracking-wider mt-1.5 sm:mt-2">UNA PRODUCCIÓN DE</span>
              <div className="mt-1">
                <Image
                  src="/images/footer/Orsai Tech (1).png"
                  alt="Orsai Tech"
                  width={100}
                  height={60}
                  className="h-auto w-20 sm:w-24 md:w-[100px]"
                />
              </div>
            </Link>
          </div>

          {/* Links Section */}
          <div className="flex gap-12 sm:gap-16 md:gap-24">
            {/* Enlaces */}
            <div>
              <h4 className="text-cream font-bold mb-3 sm:mb-4 text-sm sm:text-base">Enlaces</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="#proyectos" className="text-cream/70 hover:text-cream transition-colors duration-300 ease-out text-sm sm:text-base block py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream rounded">
                    Proyectos
                  </Link>
                </li>
                <li>
                  <Link href="#quienes-somos" className="text-cream/70 hover:text-cream transition-colors duration-300 ease-out text-sm sm:text-base block py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream rounded">
                    Quénes somos
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legales */}
            <div>
              <h4 className="text-cream font-bold mb-3 sm:mb-4 text-sm sm:text-base">Legales</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/terminos" className="text-cream/70 hover:text-cream transition-colors duration-300 ease-out text-sm sm:text-base block py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream rounded">
                    Términos y condiciones
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
