"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-cream py-6 px-6 md:px-12 lg:px-20">
      <nav className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo */}
        <Link href="/" className="flex flex-col">
          <span className="text-forest font-serif text-3xl md:text-4xl font-normal">
            <span className="italic">P</span>18
          </span>
          <span className="text-forest text-xs tracking-wider font-semibold">PROYECTO 18</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10">
          <Link href="/" className="text-forest font-medium hover:opacity-70 transition-opacity">
            INICIO
          </Link>
          <Link href="#proyectos" className="text-forest font-medium hover:opacity-70 transition-opacity">
            PROYECTOS
          </Link>
          <Link href="#transparencia" className="text-forest font-medium hover:opacity-70 transition-opacity">
            TRANSPARENCIA
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden text-forest p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden mt-4 py-4 border-t border-forest/20">
          <div className="flex flex-col gap-4">
            <Link
              href="/"
              className="text-forest font-medium hover:opacity-70 transition-opacity"
              onClick={() => setIsMenuOpen(false)}
            >
              INICIO
            </Link>
            <Link
              href="#proyectos"
              className="text-forest font-medium hover:opacity-70 transition-opacity"
              onClick={() => setIsMenuOpen(false)}
            >
              PROYECTOS
            </Link>
            <Link
              href="#transparencia"
              className="text-forest font-medium hover:opacity-70 transition-opacity"
              onClick={() => setIsMenuOpen(false)}
            >
              TRANSPARENCIA
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
