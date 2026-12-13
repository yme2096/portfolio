import { Link } from "react-router-dom"
import { FaGithub, FaLinkedin } from "react-icons/fa"

export default function Home() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-8 sm:py-32">
      <p className="mb-4 font-medium text-cyan-200">Java and full-stack development</p>
      <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">Hi, I’m Jayachandra.</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
        I’m a computer science undergraduate building full-stack applications with Java, Spring Boot, React and SQL. My projects include an AI meeting workspace, a customer support SaaS and real-time messaging.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/projects" className="rounded-lg bg-cyan-300 px-5 py-3 font-semibold text-slate-950 hover:bg-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">View projects</Link>
        <Link to="/contact" className="rounded-lg border border-slate-600 px-5 py-3 font-semibold hover:border-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">Contact me</Link>
      </div>
      <div className="mt-8 flex gap-6">
        <a href="https://github.com/yme2096" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded text-2xl text-slate-300 hover:text-cyan-200"><FaGithub aria-hidden="true" /></a>
        <a href="https://www.linkedin.com/in/jayachandrareddy-dev/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded text-2xl text-slate-300 hover:text-cyan-200"><FaLinkedin aria-hidden="true" /></a>
      </div>
    </section>
  )
}
