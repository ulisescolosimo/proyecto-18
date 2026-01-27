import { Header } from "@/components/p18/header"
import { Hero } from "@/components/p18/hero"
import { About } from "@/components/p18/about"
import { Quote } from "@/components/p18/quote"
import { Projects } from "@/components/p18/projects"
import { Features } from "@/components/p18/features"
import { ProjectForm } from "@/components/p18/project-form"
import { Footer } from "@/components/p18/footer"

const stagger = (ms: number) => ({ animationDelay: `${ms}ms` })

export default function HomePage() {
  return (
    <main className="min-h-screen bg-cream relative grain">
      <Header />
      <div className="animate-fade-in-up opacity-0" style={stagger(0)}>
        <Hero />
      </div>
      <div className="animate-fade-in-up opacity-0" style={stagger(120)}>
        <Projects />
      </div>
      <div className="animate-fade-in-up opacity-0" style={stagger(220)}>
        <Quote />
      </div>
      <div className="animate-fade-in-up opacity-0" style={stagger(320)}>
        <About />
      </div>
      <div className="animate-fade-in-up opacity-0" style={stagger(420)}>
        <Features />
      </div>
      <div className="animate-fade-in-up opacity-0" style={stagger(520)}>
        <ProjectForm />
      </div>
      <div className="animate-fade-in-up opacity-0" style={stagger(620)}>
        <Footer />
      </div>
    </main>
  )
}
