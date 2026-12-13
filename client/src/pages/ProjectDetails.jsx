import { Link, useParams } from "react-router-dom"
import ProjectLinks from "../components/ProjectLinks"
import projectData from "../data/projectData"

export default function ProjectDetails() {
  const { name } = useParams()
  const project = projectData.find((item) => item.id === name)

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-8 sm:py-20">
      <Link to="/projects" className="text-cyan-200 underline underline-offset-4">All projects</Link>
      {project ? (
        <>
          <p className="mt-8 text-sm font-medium text-cyan-200">{project.category} · {project.status}</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">{project.title}</h1>
          <p className="my-5 max-w-2xl text-lg leading-relaxed text-slate-300">{project.description}</p>
          <ProjectLinks project={project} />
          {project.notes && <p className="mt-4 text-slate-300">{project.notes}</p>}
          {project.image && <img src={project.image} alt={`${project.title} screenshot`} className="mt-8 max-h-[32rem] w-full rounded-2xl border border-slate-800 object-contain" />}
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="mb-3 text-2xl font-semibold">Features</h2>
              <ul className="list-disc space-y-2 pl-5 text-slate-300">
                {project.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
            </div>
            <div>
              <h2 className="mb-3 text-2xl font-semibold">Technology stack</h2>
              <p className="text-slate-300">{project.tech.join(" · ")}</p>
              {project.learned && <><h2 className="mb-3 mt-6 text-2xl font-semibold">What I learned</h2><p className="text-slate-300">{project.learned}</p></>}
              {project.challenges && <><h2 className="mb-3 mt-6 text-2xl font-semibold">Challenges</h2><p className="text-slate-300">{project.challenges}</p></>}
            </div>
          </div>
        </>
      ) : (
        <h1 className="mt-8 text-4xl font-bold">Project not found</h1>
      )}
    </section>
  )
}
