import { Header } from "@/components/p18/header"
import { Hero } from "@/components/p18/hero"
import { About } from "@/components/p18/about"
import { Quote } from "@/components/p18/quote"
import { Projects } from "@/components/p18/projects"
import { Features } from "@/components/p18/features"
import { ProjectForm } from "@/components/p18/project-form"
import { Footer } from "@/components/p18/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-cream">
      <Header />
      <Hero />
      <About />
      <Quote />
      <Projects />
      <Features />
      <ProjectForm />
      <Footer />
    </main>
  )
}
