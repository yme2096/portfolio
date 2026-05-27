import chatHome from "../assets/chatapp/Home-Page.png"
import shopHome from "../assets/shopsmart/Home Page.png"
import portfolioHome from "../assets/portfolio/Home page.png"

const projectData = [

  {
    id: "realtime-chat-app",

    title: "Production Real-Time Chat Application",

    image: chatHome,

    description:
      "A production-ready full stack real-time chat application with Socket.IO, JWT authentication, MongoDB Atlas, Redis caching, Cloudinary uploads and real-time audio/video communication.",

    tech: [
      "React",
      "Node.js",
      "Express.js",
      "Socket.IO",
      "MongoDB",
      "Redis",
      "JWT",
      "Cloudinary",
      "WebRTC",
      "Tailwind CSS"
    ],

    features: [
      "Real-Time Messaging",
      "One-to-One Chats",
      "Group Chats",
      "Audio Calling",
      "Video Calling",
      "Typing Indicators",
      "Read Receipts",
      "Voice Messages",
      "Media Uploads",
      "JWT Authentication",
      "Online/Offline Status",
      "Push Notifications",
      "PWA Support",
      "Dark Mode UI",
      "Cloud Deployment"
    ],

    learned:
      "Learned real-time socket communication, WebRTC audio/video streaming, scalable backend architecture, JWT authentication, Redis caching and production deployment workflows.",

    challenges:
      "Solved Socket.IO synchronization issues, WebRTC peer connection handling, production CORS problems, MongoDB Atlas deployment and real-time event management.",

    github: "https://github.com/yme2096/realtime-chat-app",

    live: "https://realtime-chat-app-beta-rose.vercel.app"
  },

  {
    id: "shopsmart-ai",

    title: "ShopSmart AI – MERN Ecommerce Platform",

    image: shopHome,

    description:
      "A fully functional full stack MERN ecommerce platform inspired by Amazon and Flipkart with authentication, admin dashboard, Razorpay payments and cloud deployment.",

    tech: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Tailwind CSS",
      "Cloudinary",
      "Razorpay"
    ],

    features: [
      "JWT Authentication System",
      "Admin Dashboard",
      "Add, Edit & Delete Products",
      "Shopping Cart System",
      "Razorpay Payment Integration",
      "Cloudinary Image Uploads",
      "Protected Routes",
      "Responsive UI",
      "Cloud Deployment"
    ],

    learned:
      "Learned full stack MERN architecture, authentication, payment gateway integration, cloud deployment and production debugging.",

    challenges:
      "Solved deployment issues, CORS configuration, frontend/backend integration and MongoDB Atlas connection problems.",

    github: "https://github.com/yme2096/shopsmart-ai",

    live: "https://shopsmart-ai-drab.vercel.app"
  },

  {
    id: "portfolio",

    title: "Full Stack Portfolio Website",

    image: portfolioHome,

    description:
      "Modern futuristic portfolio website with React frontend, Node.js backend, MySQL database and WhatsApp integration.",

    tech: [
      "React",
      "Node.js",
      "Express.js",
      "MySQL",
      "Tailwind CSS",
      "Framer Motion"
    ],

    features: [
      "Dynamic Project Pages",
      "Glassmorphism UI",
      "Animated Transitions",
      "WhatsApp Integration",
      "Backend Contact API",
      "MySQL Database Storage",
      "Responsive Design",
      "Cloud Deployment"
    ],

    learned:
      "Learned frontend/backend integration, deployment workflow, API handling and cloud database connection.",

    challenges:
      "Solved deployment issues, API integration problems and production database configuration.",

    github: "https://github.com/yme2096/portfolio",

    live: "https://portfolio-one-pi-33.vercel.app/"
  }

]

export default projectData