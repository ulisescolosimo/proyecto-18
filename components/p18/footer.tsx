import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-forest py-12 md:py-16 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-10">
          {/* Logo Section */}
          <div>
            <Link href="/" className="flex flex-col">
              <span className="text-cream font-serif text-4xl md:text-5xl font-normal">
                <span className="italic">P</span>18
              </span>
              <span className="text-cream/70 text-xs tracking-wider mt-2">UNA PRODUCCIÓN DE</span>
              <span className="text-cream font-serif text-xl mt-1">
                <span className="italic">Orsai</span> <span className="font-normal">Tech</span>
              </span>
            </Link>
          </div>

          {/* Links Section */}
          <div className="flex gap-16 md:gap-24">
            {/* Enlaces */}
            <div>
              <h4 className="text-cream font-bold mb-4">Enlaces</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="#proyectos" className="text-cream/70 hover:text-cream transition-colors">
                    Proyectos
                  </Link>
                </li>
                <li>
                  <Link href="#quienes-somos" className="text-cream/70 hover:text-cream transition-colors">
                    Quénes somos
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legales */}
            <div>
              <h4 className="text-cream font-bold mb-4">Legales</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/terminos" className="text-cream/70 hover:text-cream transition-colors">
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
