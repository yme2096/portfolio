const linkStyle = "inline-flex items-center rounded-lg border border-slate-600 px-4 py-2 text-sm font-semibold text-slate-100 hover:border-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"

export default function ProjectLinks({ project }) {
  const demo = project.demo ?? project.live

  return (
    <div className="flex flex-wrap gap-3">
      {demo && (
        <a className={linkStyle} href={demo} target="_blank" rel="noopener noreferrer" aria-label={`Live Demo for ${project.title}`}>
          Live Demo
        </a>
      )}
      <a className={linkStyle} href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`GitHub repository for ${project.title}`}>
        GitHub
      </a>
    </div>
  )
}
