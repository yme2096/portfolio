import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import projectData from "../data/projectData"

function Projects() {

  return (

    <div className="min-h-screen bg-black text-white relative overflow-hidden px-10 py-24">

      {/* Glow Effects */}

      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-cyan-500 opacity-20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-blue-500 opacity-20 blur-[120px] rounded-full"></div>

      {/* Heading */}

      <div className="text-center mb-24 relative z-10">

        <h1 className="text-6xl font-bold mb-6">

          My <span className="text-cyan-400">Projects</span>

        </h1>

        <p className="text-gray-300 text-xl">

          Full stack projects showcasing development and problem solving skills.

        </p>

      </div>

      {/* Project Cards */}

      <div className="space-y-16 relative z-10">

        {projectData.map((project, index) => (

          <motion.div
            key={project.id}

            initial={{ opacity: 0, y: 60 }}

            whileInView={{ opacity: 1, y: 0 }}

            transition={{ duration: 0.7, delay: index * 0.2 }}

            viewport={{ once: true }}

            whileHover={{
              scale: 1.02,
              y: -10
            }}

            className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-[35px] p-12 hover:shadow-[0_0_40px_rgba(0,255,255,0.15)] transition duration-500"
          >

            <div className="grid md:grid-cols-2 gap-14">

              {/* Left Side */}

              <div>

               {/* Project Image */}

<img
  src={project.image}
  alt={project.title}
  className="h-72 w-full object-cover rounded-3xl mb-8 border border-white/10"
/>
                {/* Buttons */}

                <div className="flex gap-5">

                  {/* Live Demo */}

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="px-6 py-3 rounded-full bg-cyan-400 text-black font-semibold hover:bg-cyan-300 transition duration-300"
                  >

                    Live Demo

                  </a>

                  {/* GitHub */}

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="px-6 py-3 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition duration-300"
                  >

                    GitHub

                  </a>

                </div>

              </div>

              {/* Right Side */}

              <div className="flex flex-col justify-center">

                {/* Title */}

                <Link to={`/projects/${project.id}`}>

                  <h2 className="text-5xl font-semibold mb-6 hover:text-cyan-300 transition cursor-pointer">

                    {project.title}

                  </h2>

                </Link>

                {/* Description */}

                <p className="text-gray-300 text-lg leading-relaxed mb-8">

                  {project.description}

                </p>

                {/* Tech Stack */}

                <div className="flex flex-wrap gap-4 mb-10">

                  {project.tech.map((item, i) => (

                    <div
                      key={i}
                      className="px-5 py-3 rounded-full bg-cyan-400/10 border border-cyan-300/20 text-cyan-200"
                    >

                      {item}

                    </div>

                  ))}

                </div>

                {/* What I Learned */}

                <div className="mb-8">

                  <h3 className="text-cyan-300 text-2xl mb-3">

                    What I Learned

                  </h3>

                  <p className="text-gray-300 leading-relaxed">

                    {project.learned}

                  </p>

                </div>

                {/* Skills Implemented */}

                <div>

                  <h3 className="text-cyan-300 text-2xl mb-3">

                    Skills Implemented

                  </h3>

                  <p className="text-gray-300 leading-relaxed">

                    {project.challenges}

                  </p>

                </div>

              </div>

            </div>

          </motion.div>

        ))}

      </div>

    </div>

  )
}

export default Projects