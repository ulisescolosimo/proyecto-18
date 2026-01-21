export function Quote() {
  return (
    <section className="bg-forest py-20 md:py-32 px-6 md:px-12 lg:px-20 relative overflow-hidden">
      {/* Wavy Pattern Background */}
      <div className="absolute inset-0 opacity-30">
        <svg
          viewBox="0 0 1200 600"
          className="w-full h-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern id="wavyPattern" patternUnits="userSpaceOnUse" width="100" height="100">
              <path
                d="M0 50 Q25 25, 50 50 T100 50"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-forest-light"
              />
            </pattern>
          </defs>
          
          {/* Organic wavy lines */}
          <path
            d="M-50 100 Q100 50, 200 150 T400 100 T600 200 T800 100 T1000 150 T1250 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            className="text-forest-light"
          />
          <path
            d="M-50 200 Q150 150, 300 250 T500 200 T700 300 T900 200 T1100 250 T1250 200"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            className="text-forest-light"
          />
          <path
            d="M-50 350 Q100 300, 250 400 T450 350 T650 450 T850 350 T1050 400 T1250 350"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            className="text-forest-light"
          />
          <path
            d="M-50 500 Q150 450, 350 550 T550 500 T750 600 T950 500 T1150 550 T1250 500"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            className="text-forest-light"
          />
          <path
            d="M-50 50 Q200 0, 400 100 T600 50 T800 150 T1000 50 T1250 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            className="text-forest-light"
          />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <blockquote className="text-cream font-serif text-3xl md:text-5xl lg:text-6xl leading-tight">
          <span className="italic text-cream/70">Lo</span>{" "}
          <span className="font-bold">colectivo no es una idea:</span>
          <br />
          <span className="font-bold">es un</span>{" "}
          <span className="text-mint font-bold">método</span>
          <span className="font-bold">.</span>
        </blockquote>
      </div>
    </section>
  )
}
