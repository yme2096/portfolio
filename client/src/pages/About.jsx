import { motion } from "framer-motion"

function About() {

  return (

    <motion.div
      className="min-h-screen bg-black text-white relative overflow-hidden px-10 py-24"

      initial={{ opacity: 0, y: 40 }}

      animate={{ opacity: 1, y: 0 }}

      transition={{ duration: 0.8 }}
    >

      {/* Glow Effects */}

      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-cyan-500 opacity-20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-blue-500 opacity-20 blur-[120px] rounded-full"></div>

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-24">

          <h1 className="text-6xl font-bold mb-6">

            About <span className="text-cyan-400">Me</span>

          </h1>

          <p className="text-gray-300 text-xl max-w-3xl mx-auto leading-relaxed">

            Passionate full stack developer focused on building
            modern applications and immersive digital experiences.

          </p>

        </div>

        {/* Main Grid */}

        <div className="grid md:grid-cols-2 gap-16 items-center mb-28">

          {/* Left Side */}

          <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-[35px] p-12">

            <h2 className="text-4xl font-semibold mb-8">

              My Journey

            </h2>

            <p className="text-gray-300 text-lg leading-relaxed mb-8">

              Started learning programming with a strong interest
              in software development and problem solving.

            </p>

            <p className="text-gray-300 text-lg leading-relaxed mb-8">

              Focused on Java, DSA, React and full stack development
              while building modern projects and improving engineering skills.

            </p>

            <p className="text-gray-300 text-lg leading-relaxed">

              Passionate about creating premium digital experiences
              and becoming a highly skilled software engineer.

            </p>

          </div>

          {/* Right Side */}

          <div className="grid grid-cols-2 gap-8">

            <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-[30px] p-10 text-center">

              <h2 className="text-5xl font-bold text-cyan-300 mb-4">

                10+

              </h2>

              <p className="text-gray-300">

                Technologies Learned

              </p>

            </div>

            <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-[30px] p-10 text-center">

              <h2 className="text-5xl font-bold text-cyan-300 mb-4">

                3+

              </h2>

              <p className="text-gray-300">

                Projects Built

              </p>

            </div>

            <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-[30px] p-10 text-center">

              <h2 className="text-5xl font-bold text-cyan-300 mb-4">

                DSA

              </h2>

              <p className="text-gray-300">

                Problem Solving Focus

              </p>

            </div>

            <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-[30px] p-10 text-center">

              <h2 className="text-5xl font-bold text-cyan-300 mb-4">

                Full Stack

              </h2>

              <p className="text-gray-300">

                Development Path

              </p>

            </div>

          </div>

        </div>

        {/* Skills Section */}

        <div>

          <h2 className="text-5xl font-semibold text-center mb-20">

            Skills & <span className="text-cyan-400">Technologies</span>

          </h2>

          <div className="flex flex-wrap justify-center gap-6">

            {[
              "React",
              "Java",
              "Node.js",
              "Express.js",
              "SQL",
              "DSA",
              "Git",
              "Tailwind CSS",
              "REST APIs"
            ].map((skill, index) => (

              <motion.div
                key={index}

                whileHover={{
                  scale: 1.08
                }}

                className="px-8 py-4 rounded-full bg-cyan-400/10 border border-cyan-300/20 text-cyan-200 text-lg backdrop-blur-xl"
              >

                {skill}

              </motion.div>

            ))}

          </div>

        </div>

      </div>

    </motion.div>

  )
}

export default About