import Image from "next/image"

export function Quote() {
  return (
    <section className="bg-forest py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12 lg:px-20 relative overflow-hidden min-h-screen flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 opacity-30">
        <Image
          src="/images/test-p18.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-20 px-2 sm:px-0">
        <blockquote className="text-cream text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[86px] font-bold leading-[1.05] tracking-tight text-balance" style={{ fontFamily: 'Inter Tight', letterSpacing: '-0.02em' }}>
          Lo colectivo no es una <br className="hidden sm:block" /> idea:
          es un <span className="text-[#6CE983]">método</span>.
        </blockquote>
      </div>
    </section>
  )
}
