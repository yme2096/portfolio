import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { FaGithub, FaLinkedin } from "react-icons/fa"

function Home() {

  return (

    <motion.div
      className="relative overflow-hidden text-white min-h-screen"

      initial={{ opacity: 0, y: 40 }}

      animate={{ opacity: 1, y: 0 }}

      transition={{ duration: 0.8 }}
    >

      {/* Background Glow */}

      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-cyan-500 opacity-20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-blue-500 opacity-20 blur-[120px] rounded-full"></div>

      {/* Hero Section */}

      <section className="flex flex-col justify-center items-center text-center h-[85vh] px-6 relative z-10">

        {/* Small Heading */}

        <p className="text-cyan-400 text-xl mb-4">

          Welcome To My Portfolio

        </p>

        {/* Main Heading */}

        <h2 className="text-6xl md:text-7xl font-extrabold leading-tight mb-6">

          Hi, I'm{" "}

          <span className="text-cyan-400">

            Jayachandra

          </span>

        </h2>

        {/* Description */}

        <p className="text-gray-300 text-xl max-w-3xl mb-10 leading-relaxed">

          Full stack developer passionate about building
          scalable web applications, realtime communication systems
          and modern digital experiences using React, Java,
          Node.js, MongoDB and SQL.

        </p>

        {/* Buttons */}

        <div className="flex gap-6 flex-wrap justify-center mb-10">

          {/* View Projects */}

          <Link to="/projects">

            <button className="bg-cyan-400 text-black px-8 py-3 rounded-xl text-lg font-semibold hover:bg-cyan-300 transition duration-300">

              View Projects

            </button>

          </Link>

          {/* Contact Me */}

          <Link to="/contact">

            <button className="border border-cyan-400 text-cyan-400 px-8 py-3 rounded-xl text-lg font-semibold hover:bg-cyan-400 hover:text-black transition duration-300">

              Contact Me

            </button>

          </Link>

        </div>

        {/* Social Icons */}

        <div className="flex gap-8">

          {/* GitHub */}

          <a
            href="https://github.com/yme2096"
            target="_blank"
            rel="noopener noreferrer"
            className="text-4xl text-gray-300 hover:text-cyan-400 transition duration-300 hover:scale-110"
          >

            <FaGithub />

          </a>

          {/* LinkedIn */}

          <a
            href="https://www.linkedin.com/in/jayachandrareddy-dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-4xl text-gray-300 hover:text-cyan-400 transition duration-300 hover:scale-110"
          >

            <FaLinkedin />

          </a>

        </div>

      </section>

    </motion.div>

  )
}

export default Home