import { useState } from "react"

import {
  BrowserRouter,
  Routes,
  Route,
  NavLink
} from "react-router-dom"

import Home from "./pages/Home"
import Projects from "./pages/Projects"
import About from "./pages/About"
import Contact from "./pages/Contact"
import ProjectDetails from "./pages/ProjectDetails"

function App() {

  const [position, setPosition] = useState({
    x: 0,
    y: 0
  })

  return (

    <BrowserRouter>

      <div
        className="bg-black min-h-screen text-white relative overflow-hidden"

        onMouseMove={(e) => {

          setPosition({
            x: e.clientX,
            y: e.clientY
          })

        }}
      >

        {/* Mouse Glow */}

        <div
          className="pointer-events-none fixed inset-0 z-30 transition duration-300"

          style={{

            background: `radial-gradient(
              300px at ${position.x}px ${position.y}px,
              rgba(34,211,238,0.15),
              transparent 80%
            )`

          }}
        ></div>

        {/* Navbar */}

        <nav className="flex justify-between items-center px-10 py-6 border-b border-white/10 relative z-40">

          <h1 className="text-3xl font-semibold text-cyan-300">

            Jayachandra

          </h1>

          <ul className="flex gap-10 text-lg">

            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-cyan-300"
                  : "hover:text-cyan-300 transition"
              }
            >
              <li>Home</li>
            </NavLink>

            <NavLink
              to="/projects"
              className={({ isActive }) =>
                isActive
                  ? "text-cyan-300"
                  : "hover:text-cyan-300 transition"
              }
            >
              <li>Projects</li>
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive
                  ? "text-cyan-300"
                  : "hover:text-cyan-300 transition"
              }
            >
              <li>About</li>
            </NavLink>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive
                  ? "text-cyan-300"
                  : "hover:text-cyan-300 transition"
              }
            >
              <li>Contact</li>
            </NavLink>

          </ul>

        </nav>

        {/* Routes */}

        <div className="relative z-40">

          <Routes>

            <Route path="/" element={<Home />} />

            <Route path="/projects" element={<Projects />} />

            <Route
              path="/projects/:name"
              element={<ProjectDetails />}
            />

            <Route path="/about" element={<About />} />

            <Route path="/contact" element={<Contact />} />

          </Routes>

        </div>

      </div>

    </BrowserRouter>

  )
}

export default App