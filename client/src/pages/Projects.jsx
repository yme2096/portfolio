import { useState } from "react"
import { Link } from "react-router-dom"
import ProjectLinks from "../components/ProjectLinks"
import projectData from "../data/projectData"

const filters = [
  { label: "All projects", matches: () => true },
  { label: "Public demos", matches: (project) => Boolean(project.demo ?? project.live) },
  { label: "Local development", matches: (project) => !(project.demo ?? project.live) },
]

export default function Projects() {
  const [filter, setFilter] = useState(filters[0])
  const visibleProjects = projectData.filter(filter.matches)

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-8 sm:py-20">
      <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">Projects</h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-300">
        Full-stack applications spanning AI workflows, real-time communication and ecommerce.
      </p>
      <div role="group" aria-label="Filter projects" className="my-8 flex flex-wrap gap-3">
        {filters.map((option) => (
          <button
            key={option.label}
            type="button"
            aria-pressed={filter === option}
            onClick={() => setFilter(option)}
            className="rounded-full border border-slate-600 px-4 py-2 text-sm font-semibold hover:border-cyan-300 aria-pressed:border-cyan-300 aria-pressed:bg-cyan-300 aria-pressed:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
          >
            {option.label}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{visibleProjects.length} projects shown</p>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {visibleProjects.map((project) => (
          <article key={project.id} className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-950">
            {project.image && (
              <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" className="aspect-video w-full border-b border-slate-800 object-contain" />
            )}
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <p className="text-sm font-medium text-cyan-200">{project.category} · {project.status}</p>
              <h2 className="mt-2 text-2xl font-semibold">
                <Link className="rounded hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-cyan-300" to={`/projects/${project.id}`}>{project.title}</Link>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.description}</p>
              <ul aria-label="Technology stack" className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((technology) => (
                  <li key={technology} className="rounded-md bg-slate-800 px-2 py-1 text-xs text-slate-100">{technology}</li>
                ))}
              </ul>
              <ul className="mb-6 mt-5 list-disc space-y-1 pl-5 text-sm text-slate-300">
                {(project.highlights ?? project.features.slice(0, 4)).map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
              {project.notes && <p className="mb-5 text-sm text-slate-400">{project.notes}</p>}
              <div className="mt-auto"><ProjectLinks project={project} /></div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
