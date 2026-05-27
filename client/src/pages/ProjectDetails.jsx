import { useParams } from "react-router-dom"
import projectData from "../data/projectData"

function ProjectDetails() {

  const { name } = useParams()

  const project = projectData.find(
    (item) => item.id === name
  )

  return (

    <div className="min-h-screen bg-black text-white px-10 py-24 relative overflow-hidden">

      {/* Glow Effects */}

      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-cyan-500 opacity-20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-blue-500 opacity-20 blur-[120px] rounded-full"></div>

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Title */}

        <h1 className="text-6xl font-bold mb-8">

          {project.title}

        </h1>

        {/* Banner */}

<img
  src={project.image}
  alt={project.title}
  className="h-[450px] w-full object-cover rounded-[40px] mb-16 border border-white/10"
/>
        {/* Buttons */}

        <div className="flex gap-6 mb-20">

          {/* Live Demo */}

          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-full bg-cyan-400 text-black font-semibold hover:bg-cyan-300 transition duration-300"
          >

            Live Demo

          </a>

          {/* GitHub */}

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition duration-300"
          >

            GitHub

          </a>

        </div>

        {/* Main Grid */}

        <div className="grid md:grid-cols-2 gap-16">

          {/* Left Side */}

          <div>

            <h2 className="text-4xl font-semibold mb-8 text-cyan-300">

              Project Overview

            </h2>

            <p className="text-gray-300 text-lg leading-relaxed mb-12">

              {project.description}

            </p>

            <h2 className="text-4xl font-semibold mb-8 text-cyan-300">

              Features

            </h2>

            <div className="space-y-5 text-lg text-gray-300">

              {project.features.map((feature, index) => (

                <p key={index}>
                  ✔ {feature}
                </p>

              ))}

            </div>

          </div>

          {/* Right Side */}

          <div>

            <h2 className="text-4xl font-semibold mb-8 text-cyan-300">

              Technologies Used

            </h2>

            <div className="flex flex-wrap gap-4 mb-16">

              {project.tech.map((item, index) => (

                <div
                  key={index}
                  className="px-5 py-3 rounded-full bg-cyan-400/10 border border-cyan-300/20 text-cyan-200"
                >

                  {item}

                </div>

              ))}

            </div>

            <h2 className="text-4xl font-semibold mb-8 text-cyan-300">

              What I Learned

            </h2>

            <p className="text-gray-300 text-lg leading-relaxed mb-12">

              {project.learned}

            </p>

            <h2 className="text-4xl font-semibold mb-8 text-cyan-300">

              Challenges Faced

            </h2>

            <p className="text-gray-300 text-lg leading-relaxed">

              {project.challenges}

            </p>

          </div>

        </div>

      </div>

    </div>

  )
}

export default ProjectDetails