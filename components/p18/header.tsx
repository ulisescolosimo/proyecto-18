"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 0)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 bg-cream px-6 md:px-12 lg:px-20 transition-all duration-300 ${
        isScrolled ? "py-3 shadow-md shadow-forest/10" : "py-6"
      }`}
    >
      <nav aria-label="Principal" className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo */}
        <Link href="/" className={`flex flex-col transition-all duration-300 ${isScrolled ? "gap-1 sm:gap-1.5" : "gap-2 sm:gap-3"}`}>
          <Image 
            src="/images/header/P18 (2).png" 
            alt="" 
            width={60} 
            height={30} 
            className={`w-auto object-contain transition-all duration-300 ${isScrolled ? "h-5 sm:h-5 md:h-6" : "h-6 sm:h-7 md:h-8"}`}
            priority
          />
          <span className={`text-forest tracking-wider font-semibold transition-all duration-300 ${isScrolled ? "text-[9px] sm:text-[10px]" : "text-[10px] sm:text-xs"}`}>
            PROYECTO 18
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className={`hidden md:flex items-center font-medium tracking-wide transition-all duration-300 ${isScrolled ? "gap-6 text-sm" : "gap-10 text-base"}`}>
          <Link href="/" className="text-forest hover:underline underline-offset-4 transition-colors duration-300 ease-out">
            INICIO
          </Link>
          <Link href="/#proyectos" className="text-forest hover:underline underline-offset-4 transition-colors duration-300 ease-out">
            PROYECTOS
          </Link>
          <Link href="/#transparencia" className="text-forest hover:underline underline-offset-4 transition-colors duration-300 ease-out">
            TRANSPARENCIA
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden text-forest p-2 rounded-lg hover:bg-forest/5 active:bg-forest/10 transition-colors duration-200 ease-out"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={isScrolled ? 20 : 24} /> : <Menu size={isScrolled ? 20 : 24} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden mt-4 py-4 border-t border-forest/20">
          <div className="flex flex-col gap-4">
            <Link
              href="/"
              className="text-forest font-medium tracking-wide hover:underline underline-offset-4 transition-colors duration-300 ease-out py-1"
              onClick={() => setIsMenuOpen(false)}
            >
              INICIO
            </Link>
            <Link
              href="/#proyectos"
              className="text-forest font-medium tracking-wide hover:underline underline-offset-4 transition-colors duration-300 ease-out py-1"
              onClick={() => setIsMenuOpen(false)}
            >
              PROYECTOS
            </Link>
            <Link
              href="/#transparencia"
              className="text-forest font-medium tracking-wide hover:underline underline-offset-4 transition-colors duration-300 ease-out py-1"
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
