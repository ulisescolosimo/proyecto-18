"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import Image from "next/image"

export function ProjectForm() {
  const [category, setCategory] = useState("")
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  const categories = ["Radio", "Audiovisual", "Editorial", "Experiencia en vivo", "Podcast", "Otro"]

  return (
    <section id="postular" className="bg-cream py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-12 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/test-p18.png"
          alt=""
          fill
          className="object-cover"
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-20">
        <div className="bg-forest rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 lg:p-16">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-24">
            {/* Left Content */}
            <div>
              <h2 className="text-cream font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-5 md:mb-6 lg:mb-8 text-balance">
                Postulá tu
                <br />
                <span className="text-mint">Proyecto</span>
              </h2>

              <div className="space-y-4 sm:space-y-5 lg:space-y-6 text-cream/90">
                <p className="font-['Inter_Tight'] font-normal text-base sm:text-lg lg:text-xl leading-relaxed text-balance">
                  <strong className="font-semibold">¿Tenés un proyecto cultural que querés llevar adelante?</strong>{" "}
                  Ya sea radio, audiovisual, experiencias en vivo o contenido editorial, podemos ayudarte a encontrar y potenciar la comunidad que lo sostenga y lo haga crecer.
                </p>
                <p className="font-['Inter_Tight'] font-normal text-base sm:text-lg lg:text-xl leading-relaxed text-balance">
                  Contanos quién sos y qué querés armar. Puede ser un proyecto nuevo o una comunidad que ya está andando: nosotros te ayudamos a organizarla para que llegue más lejos.
                </p>
              </div>
            </div>

            {/* Right Form */}
            <div>
              <form className="space-y-4 sm:space-y-5">
                {/* Project Name */}
                <div>
                  <label htmlFor="projectName" className="block text-[#6CE983] font-medium text-sm mb-2">
                    Nombre del proyecto
                  </label>
                  <input
                    type="text"
                    id="projectName"
                    name="projectName"
                    className="w-full bg-cream text-forest px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint focus-visible:ring-2 focus-visible:ring-mint min-h-[44px] transition-shadow duration-200 ease-out placeholder:text-forest/40"
                    required
                  />
                </div>

                {/* Description */}
                <div>
                  <label htmlFor="description" className="block text-[#6CE983] font-medium text-sm mb-2">
                    Descripción breve
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={3}
                    className="w-full bg-cream text-forest px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint focus-visible:ring-2 focus-visible:ring-mint resize-none transition-shadow duration-200 ease-out placeholder:text-forest/40"
                    required
                  />
                </div>

                {/* Category */}
                <div className="relative">
                  <label htmlFor="category" className="block text-[#6CE983] font-medium text-sm mb-2">
                    Categoría
                  </label>
                  <button
                    type="button"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="w-full bg-cream text-forest px-4 py-3 rounded-lg flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-mint focus-visible:ring-2 focus-visible:ring-mint min-h-[44px] transition-shadow duration-200 ease-out"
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
                          className="w-full px-4 py-3 text-left text-forest hover:bg-mint/20 transition-colors min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Video Link */}
                <div>
                  <label htmlFor="videoLink" className="block text-[#6CE983] font-medium text-sm mb-2">
                    Link a video pitch (opcional)
                  </label>
                  <input
                    type="url"
                    id="videoLink"
                    name="videoLink"
                    placeholder="https://..."
                    className="w-full bg-cream text-forest px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint focus-visible:ring-2 focus-visible:ring-mint placeholder:text-forest/40 min-h-[44px] transition-shadow duration-200 ease-out"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-[#6CE983] font-medium text-sm mb-2">
                    Correo de contacto
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Correo electrónico"
                    className="w-full bg-cream text-forest px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint focus-visible:ring-2 focus-visible:ring-mint placeholder:text-forest/40 min-h-[44px] transition-shadow duration-200 ease-out"
                    required
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-[#2CAF87] text-white font-semibold px-6 sm:px-8 py-3.5 sm:py-4 rounded-full hover:brightness-105 active:scale-[0.99] transition-all duration-300 ease-out mt-4 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream shadow-sm hover:shadow-md"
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
