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
    image: "/images/projects/chinos.jpg",
    category: "Radio",
    categoryColor: "bg-mint text-forest",
    title: "Buenas tardes China",
    author: "Jairo Straccia y Yamila Segovia",
    description: "Durante siete años fue un programa de radio hasta que fue levantado del aire. Ahora, la comunidad se convirtió en dueña: desde el 18 de agosto, durante 18 semanas, quienes aportan 18 dólares participan de una experiencia única siendo una comunidad activa detrás del programa.",
  },
  {
    id: "entrevistas-mundiales",
    image: "/images/projects/cayetano.png",
    category: "Entrevistas",
    categoryColor: "bg-pink text-cream",
    title: "Entrevistas Mundiales",
    author: "Nico Cayetano",
    description: "En la antesala del Mundial 2026, un ciclo de 18 entrevistas en vivo desde el Paseo La Plaza. Lo más importante: las entrevistas las diseña el público. Los socios productores envían preguntas, debaten y definen el guión. Cayetano se convierte en la voz de esa comunidad.",
  },
  {
    id: "el-ultimo-mundial",
    image: "/images/projects/victorhugo.png",
    category: "Derechos Mundial",
    categoryColor: "bg-mint text-forest",
    title: "El Último Mundial",
    author: "Víctor Hugo Morales",
    description: "La voz más icónica del fútbol argentino podría transmitir por última vez en el Mundial 2026. El proyecto busca financiar colectivamente la compra de los derechos de transmisión radial para que Víctor Hugo vuelva a relatar los goles de la selección. Por última vez, la voz del pueblo va al Mundial.",
  },
]

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="bg-forest rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col transition-all duration-300 ease-out hover:shadow-xl hover:shadow-forest/20 hover:-translate-y-1">
      {/* Image Container */}
      <div className={`relative h-56 sm:h-64 md:h-80 flex items-center justify-center ${project.id === "el-ultimo-mundial" ? "bg-black" : ""}`}>
        <Image
          src={project.image || "/placeholder.svg"}
          alt={project.title}
          fill
          className="object-cover"
          style={{
            objectPosition: project.id === "buenas-tardes-china" || project.id === "entrevistas-mundiales" 
              ? "center top" 
              : "center center"
          }}
        />
        {/* Category Badge */}
        <span className={`absolute top-3 right-3 sm:top-4 sm:right-4 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-transform duration-200 hover:scale-105 ${project.categoryColor}`}>
          {project.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 md:p-6 flex flex-col flex-grow">
        <h3 className="text-cream text-xl sm:text-2xl font-bold mb-1 leading-[100%]" style={{ fontFamily: 'Inter Tight' }}>{project.title}</h3>
        <p className="text-[#6CE983] text-base sm:text-lg font-bold mb-3 sm:mb-4 leading-[100%]" style={{ fontFamily: 'Inter Tight' }}>{project.author}</p>
        <p className="text-cream/80 text-sm font-normal leading-[130%] mb-4 sm:mb-6 flex-grow" style={{ fontFamily: 'Inter Tight' }}>{project.description}</p>
        
        <div className="flex justify-end">
          <Link
            href={`/proyectos/${project.id}`}
            className="inline-flex items-center justify-center bg-[#F6F0E0] text-[#0B3023] px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-bold text-sm sm:text-base leading-[100%] hover:bg-cream hover:shadow-md active:scale-[0.98] transition-all duration-300 ease-out min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
            style={{ fontFamily: 'Inter Tight' }}
          >
            Apoyar proyecto
          </Link>
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  return (
    <section id="proyectos" className="bg-cream py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10 md:mb-12">
          <h2 className="text-forest text-2xl sm:text-3xl md:text-[36px] font-bold mb-2 leading-[100%] text-balance" style={{ fontFamily: 'Inter Tight' }}>
            Proyectos en comunidad
          </h2>
          <p className="text-forest/70 text-base sm:text-lg md:text-[23px] font-normal leading-[120%] sm:leading-[100%] text-balance" style={{ fontFamily: 'Inter Tight' }}>
            Cada proyecto es financiado y gobernado por su propia audiencia
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
