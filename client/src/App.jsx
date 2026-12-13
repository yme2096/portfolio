import { BrowserRouter, Link, NavLink, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Projects from "./pages/Projects"
import About from "./pages/About"
import Contact from "./pages/Contact"
import ProjectDetails from "./pages/ProjectDetails"

const pages = [
  ["/", "Home"],
  ["/projects", "Projects"],
  ["/about", "About"],
  ["/contact", "Contact"],
]

export default function App() {
  return (
    <BrowserRouter>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-cyan-300 focus:p-3 focus:text-black">Skip to content</a>
      <header className="border-b border-slate-800 bg-slate-950">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-4 sm:px-8">
          <Link to="/" className="text-xl font-semibold text-cyan-200">Jayachandra</Link>
          <ul className="flex flex-wrap gap-x-4 gap-y-2 sm:gap-x-7">
            {pages.map(([path, title]) => (
              <li key={path}>
                <NavLink to={path} end={path === "/"} className="inline-block rounded py-1 text-sm font-medium text-slate-200 hover:text-cyan-200 aria-[current=page]:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
                  {title}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main id="main-content" tabIndex={-1} className="min-h-screen bg-black text-white">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:name" element={<ProjectDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<section className="mx-auto max-w-5xl px-4 py-16"><h1 className="text-4xl font-bold">Page not found</h1><Link to="/" className="mt-5 inline-block text-cyan-200 underline">Back to home</Link></section>} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}
