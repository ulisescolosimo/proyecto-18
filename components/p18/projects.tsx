import Image from "next/image"
import Link from "next/link"
import { SHOW_PASARON_COSAS } from "@/lib/site-config"

type ProjectStatus = "Activo" | "En preparación"

interface Project {
  id: string
  /** Sin imagen, la tarjeta se arma solo con texto. */
  image?: string
  category: string
  status: ProjectStatus
  title: string
  author?: string
  description: string
  /** Línea de tiempo corta: qué pasó, en orden. */
  timeline?: string[]
  /** Etiquetas cortas (por ejemplo, planes de aporte). */
  tags?: string[]
  cta: { label: string; href: string; external?: boolean }
}

/**
 * Datos de Buenas Tardes China verificados contra buenastardeschina.com.ar.
 * Si cambian los planes o las reglas del Fondo Chino allá, se actualiza acá.
 */
const buenasTardesChina: Project = {
  id: "buenas-tardes-china",
  image: "/images/projects/chinos.webp",
  category: "Radio",
  status: "Activo",
  title: "Buenas Tardes China",
  author: "Jairo Straccia y Yamila Segovia",
  description:
    "Siete años al aire, hasta que alguien decidió levantarlo. Hoy el programa es de su comunidad, que lo sostiene con una membresía mensual en dólares. Y el 18 de cada mes vota en vivo qué hacer con el Fondo Chino: el 18% de los fondos compartidos.",
  timeline: [
    "Siete años al aire. Un día lo levantaron.",
    "La comunidad lo sostuvo: 3.000 participantes en siete días.",
    "Hoy sale todas las mañanas, de lunes a viernes de 6 a 8.",
  ],
  tags: ["Desde USD 2 (monto libre)", "USD 6", "USD 9", "USD 18"],
  cta: {
    label: "Apoyar proyecto",
    href: "https://www.buenastardeschina.com.ar/",
    external: true,
  },
}

/**
 * En preparación. Solo texto: no usar logo ni imágenes del programa
 * sin autorización escrita. Se muestra con SHOW_PASARON_COSAS=true.
 */
const pasaronCosas: Project = {
  id: "pasaron-cosas",
  category: "Radio",
  status: "En preparación",
  title: "Pasaron Cosas",
  description:
    "Un programa de noticias en serio para un país en joda. Siete años en la radio, premiado dos veces con el Martín Fierro. ¿Y si lo sostiene su audiencia?",
  cta: { label: "Sumate a la lista de espera", href: "/lista-de-espera" },
}

const projects: Project[] = [
  buenasTardesChina,
  ...(SHOW_PASARON_COSAS ? [pasaronCosas] : []),
]

function Badge({ children, className }: { children: React.ReactNode; className: string }) {
  return (
    <span className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium ${className}`}>
      {children}
    </span>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="bg-forest rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col transition-all duration-300 ease-out hover:shadow-xl hover:shadow-forest/20 hover:-translate-y-1">
      {project.image ? (
        <div className="relative h-72 sm:h-64 md:h-80">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
            style={{ objectPosition: "center top" }}
          />
          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 flex gap-2">
            <Badge className="bg-mint text-forest">{project.category}</Badge>
          </div>
        </div>
      ) : (
        <div className="bg-forest-light px-4 sm:px-5 md:px-6 pt-4 sm:pt-5 pb-8 sm:pb-10">
          <div className="flex justify-end gap-2 mb-8 sm:mb-10">
            <Badge className="bg-mint text-forest">{project.category}</Badge>
            <Badge className="bg-cream text-forest">{project.status}</Badge>
          </div>
          <h3 className="font-serif text-[#6CE983] text-4xl sm:text-5xl font-bold leading-[95%] tracking-tight text-balance">
            {project.title}
          </h3>
        </div>
      )}

      <div className="p-4 sm:p-5 md:p-6 flex flex-col flex-grow font-serif">
        {project.image && <h3 className="text-cream text-xl sm:text-2xl font-bold mb-1 leading-[100%]">{project.title}</h3>}
        {project.author && (
          <p className="text-[#6CE983] text-base sm:text-lg font-bold leading-[100%]">{project.author}</p>
        )}
        <p className={`text-cream/80 font-normal leading-[130%] ${project.image ? "text-sm mt-3 sm:mt-4" : "text-base"}`}>{project.description}</p>

        {project.timeline && (
          <ol className="mt-4 sm:mt-5 space-y-2 border-l-2 border-[#6CE983]/50 pl-4">
            {project.timeline.map((step) => (
              <li key={step} className="text-cream text-sm leading-[130%]">
                {step}
              </li>
            ))}
          </ol>
        )}

        {project.tags && (
          <ul aria-label="Planes de aporte mensual" className="mt-4 sm:mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className="border border-cream/40 text-cream rounded-full px-3 py-1 text-xs sm:text-sm">
                {tag}
              </li>
            ))}
          </ul>
        )}

        <div className="flex justify-end mt-auto pt-5 sm:pt-6">
          <Link
            href={project.cta.href}
            target={project.cta.external ? "_blank" : undefined}
            rel={project.cta.external ? "noopener noreferrer" : undefined}
            className="inline-flex items-center justify-center bg-[#F6F0E0] text-[#0B3023] px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-bold text-sm sm:text-base text-center leading-[110%] hover:bg-cream hover:shadow-md active:scale-[0.98] transition-all duration-300 ease-out min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
          >
            {project.cta.label}
          </Link>
        </div>
      </div>
    </article>
  )
}

/** Espacio reservado para el próximo proyecto: lleva al formulario. */
function YourProjectCard() {
  return (
    <article className="rounded-2xl sm:rounded-3xl border-2 border-dashed border-forest p-6 sm:p-8 flex flex-col justify-between gap-8 font-serif min-h-[280px]">
      <div>
        <h3 className="text-forest text-xl sm:text-2xl font-bold mb-3 leading-[100%]">Acá va tu proyecto</h3>
        <p className="text-forest/80 text-sm sm:text-base leading-[130%]">
          ¿Tenés un programa, un libro, un documental o una idea con gente atrás? Contanos. Si hay comunidad, hay proyecto.
        </p>
      </div>
      <div className="flex justify-end">
        <Link
          href="#postular"
          className="inline-flex items-center justify-center border-2 border-forest text-forest px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-bold text-sm sm:text-base leading-[100%] hover:bg-forest hover:text-cream active:scale-[0.98] transition-all duration-300 ease-out min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
        >
          Postulá tu proyecto
        </Link>
      </div>
    </article>
  )
}

export function Projects() {
  return (
    <section id="proyectos" className="bg-cream py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-12 lg:px-20 scroll-mt-20">
      <div className="max-w-[1600px] mx-auto">
        <div className="mb-8 sm:mb-10 md:mb-12 font-serif">
          <h2 className="text-forest text-2xl sm:text-3xl md:text-[36px] font-bold mb-2 leading-[100%] text-balance">
            Proyectos en comunidad
          </h2>
          <p className="text-forest/70 text-base sm:text-lg md:text-[23px] font-normal leading-[120%] sm:leading-[100%] text-balance">
            Cada experiencia es financiada y dirigida por miles de dueños anónimos.
          </p>
        </div>

        <div className={`grid md:grid-cols-2 gap-5 sm:gap-6 md:gap-8 ${projects.length > 1 ? "lg:grid-cols-3" : "max-w-5xl"}`}>
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
          <YourProjectCard />
        </div>
      </div>
    </section>
  )
}
