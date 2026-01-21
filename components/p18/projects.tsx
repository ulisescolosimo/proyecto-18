import Image from "next/image"
import Link from "next/link"

interface Project {
  id: string
  image: string
  category: string
  categoryColor: string
  title: string
  author: string
  description: string
}

const projects: Project[] = [
  {
    id: "buenas-tardes-china",
    image: "/images/project-radio.jpg",
    category: "Radio",
    categoryColor: "bg-mint text-forest",
    title: "Buenas tardes China",
    author: "Jairo Straccia y Yamila Segovia",
    description: "Durante siete años fue un programa de radio hasta que fue levantado del aire. Ahora, la comunidad se convirtió en dueña: desde el 18 de agosto, durante 18 semanas, quienes aportan 18 dólares participan de una experiencia única siendo una comunidad activa detrás del programa.",
  },
  {
    id: "entrevistas-mundiales",
    image: "/images/project-entrevistas.jpg",
    category: "Entrevistas",
    categoryColor: "bg-pink text-cream",
    title: "Entrevistas Mundiales",
    author: "Nico Cayetano",
    description: "En la antesala del Mundial 2026, un ciclo de 18 entrevistas en vivo desde el Paseo La Plaza. Lo más importante: las entrevistas las diseña el público. Los socios productores envían preguntas, debaten y definen el guión. Cayetano se convierte en la voz de esa comunidad.",
  },
  {
    id: "el-ultimo-mundial",
    image: "/images/project-mundial.jpg",
    category: "Derechos Mundial",
    categoryColor: "bg-mint text-forest",
    title: "El Último Mundial",
    author: "Víctor Hugo Morales",
    description: "La voz más icónica del fútbol argentino podría transmitir por última vez en el Mundial 2026. El proyecto busca financiar colectivamente la compra de los derechos de transmisión radial para que Víctor Hugo vuelva a relatar los goles de la selección. Por última vez, la voz del pueblo va al Mundial.",
  },
]

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="bg-forest rounded-3xl overflow-hidden flex flex-col">
      {/* Image Container */}
      <div className="relative h-64 md:h-72">
        <Image
          src={project.image || "/placeholder.svg"}
          alt={project.title}
          fill
          className="object-cover"
        />
        {/* Category Badge */}
        <span className={`absolute top-4 right-4 px-4 py-2 rounded-full text-sm font-medium ${project.categoryColor}`}>
          {project.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-cream font-serif text-2xl font-bold mb-1">{project.title}</h3>
        <p className="text-mint font-medium text-sm mb-4">{project.author}</p>
        <p className="text-cream/80 text-sm leading-relaxed mb-6 flex-grow">{project.description}</p>
        
        <Link
          href={`/proyectos/${project.id}`}
          className="inline-flex items-center justify-center bg-transparent border-2 border-cream text-cream px-6 py-3 rounded-full font-medium hover:bg-cream hover:text-forest transition-colors"
        >
          Apoyar proyecto
        </Link>
      </div>
    </article>
  )
}

export function Projects() {
  return (
    <section id="proyectos" className="bg-cream py-16 md:py-24 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-12">
          <h2 className="text-forest font-serif text-3xl md:text-4xl font-bold mb-2">
            Proyectos en comunidad
          </h2>
          <p className="text-forest/70">
            Cada proyecto es financiado y gobernado por su propia audiencia
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
