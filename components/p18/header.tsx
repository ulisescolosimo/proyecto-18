"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-cream py-6 px-6 md:px-12 lg:px-20">
      <nav className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 sm:gap-3 flex-col">
          <Image 
            src="/images/header/P18 (2).png" 
            alt="Proyecto 18" 
            width={60} 
            height={30} 
            className="h-6 sm:h-7 md:h-8 w-auto object-contain"
            priority
          />
          <div className="flex flex-col">
            <span className="text-forest text-[10px] sm:text-xs tracking-wider font-semibold">PROYECTO 18</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10">
          <Link href="/" className="text-forest font-medium tracking-wide hover:text-mint transition-colors duration-300 ease-out">
            INICIO
          </Link>
          <Link href="#proyectos" className="text-forest font-medium tracking-wide hover:text-mint transition-colors duration-300 ease-out">
            PROYECTOS
          </Link>
          <Link href="#transparencia" className="text-forest font-medium tracking-wide hover:text-mint transition-colors duration-300 ease-out">
            TRANSPARENCIA
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden text-forest p-2 rounded-lg hover:bg-forest/5 active:bg-forest/10 transition-colors duration-200 ease-out"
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
              className="text-forest font-medium tracking-wide hover:text-mint transition-colors duration-300 ease-out py-1"
              onClick={() => setIsMenuOpen(false)}
            >
              INICIO
            </Link>
            <Link
              href="#proyectos"
              className="text-forest font-medium tracking-wide hover:text-mint transition-colors duration-300 ease-out py-1"
              onClick={() => setIsMenuOpen(false)}
            >
              PROYECTOS
            </Link>
            <Link
              href="#transparencia"
              className="text-forest font-medium tracking-wide hover:text-mint transition-colors duration-300 ease-out py-1"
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
