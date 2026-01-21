"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

export function ProjectForm() {
  const [category, setCategory] = useState("")
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  const categories = ["Radio", "Audiovisual", "Editorial", "Experiencia en vivo", "Podcast", "Otro"]

  return (
    <section className="bg-cream py-16 md:py-24 px-6 md:px-12 lg:px-20 relative overflow-hidden">
      {/* Decorative wavy patterns */}
      <div className="absolute top-0 left-0 w-48 h-96 opacity-40 pointer-events-none">
        <svg viewBox="0 0 200 400" className="w-full h-full">
          <path
            d="M-20 50 Q30 100, 0 150 T-20 250 T0 350 T-20 450"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-mint"
          />
          <path
            d="M20 0 Q70 50, 40 100 T20 200 T40 300 T20 400"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-mint"
          />
        </svg>
      </div>
      <div className="absolute top-0 right-0 w-48 h-96 opacity-40 pointer-events-none">
        <svg viewBox="0 0 200 400" className="w-full h-full">
          <path
            d="M220 50 Q170 100, 200 150 T220 250 T200 350 T220 450"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-mint"
          />
          <path
            d="M180 0 Q130 50, 160 100 T180 200 T160 300 T180 400"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-mint"
          />
        </svg>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="bg-forest rounded-3xl p-8 md:p-12 lg:p-16">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Left Content */}
            <div>
              <h2 className="text-cream font-serif text-3xl md:text-4xl font-bold mb-2">
                Postulá tu
                <br />
                <span className="text-mint">Proyecto</span>
              </h2>

              <div className="mt-8 space-y-4 text-cream/90">
                <p>
                  <strong>¿Tenés un proyecto cultural que querés llevar adelante?</strong>{" "}
                  Ya sea radio, audiovisual, experiencias en vivo o contenido editorial, podemos ayudarte a encontrar y potenciar la comunidad que lo sostenga y lo haga crecer.
                </p>
                <p>
                  Contanos quién sos y qué querés armar. Puede ser un proyecto nuevo o una comunidad que ya está andando: nosotros te ayudamos a organizarla para que llegue más lejos.
                </p>
              </div>
            </div>

            {/* Right Form */}
            <div>
              <form className="space-y-5">
                {/* Project Name */}
                <div>
                  <label htmlFor="projectName" className="block text-mint font-medium text-sm mb-2">
                    Nombre del proyecto
                  </label>
                  <input
                    type="text"
                    id="projectName"
                    name="projectName"
                    className="w-full bg-cream text-forest px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint"
                    required
                  />
                </div>

                {/* Description */}
                <div>
                  <label htmlFor="description" className="block text-mint font-medium text-sm mb-2">
                    Descripción breve
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={3}
                    className="w-full bg-cream text-forest px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint resize-none"
                    required
                  />
                </div>

                {/* Category */}
                <div className="relative">
                  <label htmlFor="category" className="block text-mint font-medium text-sm mb-2">
                    Categoría
                  </label>
                  <button
                    type="button"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="w-full bg-cream text-forest px-4 py-3 rounded-lg flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-mint"
                  >
                    <span className={category ? "text-forest" : "text-forest/50"}>
                      {category || "Seleccionar categoría"}
                    </span>
                    <ChevronDown className={`w-5 h-5 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} />
                  </button>
                  
                  {isDropdownOpen && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-cream rounded-lg shadow-lg z-20 overflow-hidden">
                      {categories.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => {
                            setCategory(cat)
                            setIsDropdownOpen(false)
                          }}
                          className="w-full px-4 py-3 text-left text-forest hover:bg-mint/20 transition-colors"
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Video Link */}
                <div>
                  <label htmlFor="videoLink" className="block text-mint font-medium text-sm mb-2">
                    Link a video pitch (opcional)
                  </label>
                  <input
                    type="url"
                    id="videoLink"
                    name="videoLink"
                    placeholder="https://..."
                    className="w-full bg-cream text-forest px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint placeholder:text-forest/50"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-mint font-medium text-sm mb-2">
                    Correo de contacto
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Correo electrónico"
                    className="w-full bg-cream text-forest px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint placeholder:text-forest/50"
                    required
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-mint text-forest font-semibold px-8 py-4 rounded-full hover:bg-mint/90 transition-colors mt-4"
                >
                  Enviar propuesta
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
