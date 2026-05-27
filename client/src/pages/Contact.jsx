function Contact() {

  return (

    <div className="min-h-screen bg-black text-white relative overflow-hidden px-10 py-24">

      {/* Glow Effects */}

      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-cyan-500 opacity-20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-blue-500 opacity-20 blur-[120px] rounded-full"></div>

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-24">

          <h1 className="text-6xl font-bold mb-6">

            Contact <span className="text-cyan-400">Me</span>

          </h1>

          <p className="text-gray-300 text-xl">

            Let's build something amazing together.

          </p>

        </div>

        {/* Main Grid */}

        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Left Side */}

          <div>

            <h2 className="text-5xl font-semibold leading-tight mb-10">

              Let's Talk About Your Next Project

            </h2>

            <p className="text-gray-300 text-xl leading-relaxed mb-12">

              I'm passionate about building modern full stack applications,
              solving real-world problems and creating premium digital experiences.

            </p>

            {/* Social Links */}

            <div className="space-y-6">

              <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-6">

                <p className="text-cyan-300 text-lg mb-2">
                  Email
                </p>

                <p className="text-gray-300">
                 jcreddy2096@gmail.com
                </p>

              </div>

              <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-6">

                <p className="text-cyan-300 text-lg mb-2">
                  GitHub
                </p>

                <p className="text-gray-300">
                  github.com/yme2096
                </p>

              </div>

              <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-6">

                <p className="text-cyan-300 text-lg mb-2">
                  LinkedIn
                </p>

                <p className="text-gray-300">
                  linkedin.com/in/jayachandrareddy-dev
                </p>

              </div>

            </div>

          </div>

          {/* Right Side */}

          <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-[35px] p-10">

            <h2 className="text-4xl font-semibold mb-10">

              Send Message

            </h2>

            {/* Form */}

 <form
  className="space-y-8"

  onSubmit={async (e) => {

    e.preventDefault()

    const formData = {

      name: e.target.name.value,

      email: e.target.email.value,

      message: e.target.message.value

    }

    try {

      /* Send To Backend */

      const response = await fetch(

        "https://portfolio-7744.onrender.com/contact",

        {

          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify(formData)

        }

      )

      const data = await response.json()

      console.log(data)

      /* WhatsApp Message */

      const whatsappMessage =
`Name: ${formData.name}%0AEmail: ${formData.email}%0A%0AMessage:%0A${formData.message}`

      /* Open WhatsApp */

      window.open(
        `https://wa.me/916300070859?text=${whatsappMessage}`
      )

      /* Reset Form */

      e.target.reset()

      alert("Message Sent Successfully 🚀")

    } catch (error) {

      console.log(error)

      alert("Something went wrong")

    }

  }}
>

  {/* Name */}

  <div>

    <label className="block text-gray-300 mb-3">

      Your Name

    </label>

    <input
      type="text"
      name="name"
      placeholder="Enter your name"
      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-cyan-400 transition"
    />

  </div>

  {/* Email */}

  <div>

    <label className="block text-gray-300 mb-3">

      Your Email

    </label>

    <input
      type="email"
      name="email"
      placeholder="Enter your email"
      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-cyan-400 transition"
    />

  </div>

  {/* Message */}

  <div>

    <label className="block text-gray-300 mb-3">

      Tell Me About Your Project

    </label>

    <textarea
      rows="6"
      name="message"
      placeholder="Write your message..."
      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-cyan-400 transition resize-none"
    ></textarea>

  </div>

  {/* Button */}

  <button
    className="w-full bg-cyan-400 text-black py-4 rounded-2xl font-semibold text-lg hover:bg-cyan-300 transition duration-300"
  >

    Send Message

  </button>

</form>
          </div>

        </div>

      </div>

    </div>

  )
}

export default Contact