const steps = [
  {
    title: "La comunidad aporta",
    description: "Cada persona pone lo que puede, todos los meses. Sin sponsors que opinen ni dueños que levanten el programa.",
  },
  {
    title: "La comunidad vota",
    description: "Quienes participan deciden qué se hace con el fondo común y hacia dónde va el proyecto. Un voto por persona.",
  },
  {
    title: "Todo se publica con números",
    description: "Cuánto entró, cuánto salió y qué se votó. A la vista de cualquiera, sin maquillaje.",
  },
]

export function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-forest py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12 lg:px-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto font-serif">
        <h2 className="text-cream text-2xl sm:text-3xl md:text-[36px] font-bold mb-8 sm:mb-10 md:mb-12 leading-[100%]">
          Cómo funciona, en tres pasos
        </h2>
        <ol className="grid md:grid-cols-3 gap-8 md:gap-10">
          {steps.map((step, index) => (
            <li key={step.title} className="border-t-2 border-[#6CE983] pt-5">
              <span aria-hidden="true" className="block text-[#6CE983] text-5xl sm:text-6xl font-bold leading-none mb-4">
                {index + 1}
              </span>
              <h3 className="text-cream text-xl sm:text-2xl font-bold mb-3 leading-[105%]">{step.title}</h3>
              <p className="text-cream/80 text-base leading-[135%]">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
