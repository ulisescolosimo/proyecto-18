import { Header } from "@/components/p18/header"
import { Hero } from "@/components/p18/hero"
import { About } from "@/components/p18/about"
import { Quote } from "@/components/p18/quote"
import { HowItWorks } from "@/components/p18/how-it-works"
import { Projects } from "@/components/p18/projects"
import { BtcStatus } from "@/components/p18/btc-status"
import { Features } from "@/components/p18/features"
import { ProjectForm } from "@/components/p18/project-form"
import { Footer } from "@/components/p18/footer"

// El contador de días de BTC se recalcula solo, como mucho una vez por hora.
export const revalidate = 3600

const stagger = (ms: number) => ({ animationDelay: `${ms}ms` })

export default function HomePage() {
  return (
    <main className="min-h-screen bg-cream relative grain">
      <Header />
      {/* El hero entra sin animación: es lo primero que se ve y lo que mide la carga. */}
      <Hero />
      <div className="animate-fade-in-up opacity-0" style={stagger(120)}>
        <HowItWorks />
      </div>
      <div className="animate-fade-in-up opacity-0" style={stagger(200)}>
        <Projects />
      </div>
      <div className="animate-fade-in-up opacity-0" style={stagger(280)}>
        <BtcStatus />
      </div>
      <div className="animate-fade-in-up opacity-0" style={stagger(360)}>
        <Quote />
      </div>
      <div className="animate-fade-in-up opacity-0" style={stagger(440)}>
        <Features />
      </div>
      <div className="animate-fade-in-up opacity-0" style={stagger(520)}>
        <About />
      </div>
      <div className="animate-fade-in-up opacity-0" style={stagger(600)}>
        <ProjectForm />
      </div>
      <div className="animate-fade-in-up opacity-0" style={stagger(680)}>
        <Footer />
      </div>
    </main>
  )
}
