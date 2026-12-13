import chatHome from "../assets/chatapp/Home-Page.png"
import shopHome from "../assets/shopsmart/Home Page.png"
import portfolioHome from "../assets/portfolio/Home page.png"

const existingProjects = [

  {
    id: "realtime-chat-app",

    title: "Real-Time Chat Application",

    image: chatHome,

    description:
      "A full-stack messaging application with Socket.IO, JWT authentication, MongoDB Atlas, Redis caching, Cloudinary uploads and real-time audio/video communication.",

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
      "A MERN ecommerce application with product administration, a shopping cart, authentication and Razorpay integration.",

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
      "A React portfolio with project detail pages and an Express/MySQL contact workflow with WhatsApp integration.",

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


const featuredProjects = [
  {
    "id": "notepilot",
    "title": "NotePilot",
    "category": "Meeting assistant",
    "status": "Public demo",
    "demo": "https://notepilot-yme2096.onrender.com",
    "description": "Turn recorded meetings into searchable transcripts, summaries and timestamped notes with on-device speech recognition.",
    "tech": [
      "React",
      "TypeScript",
      "Spring Boot",
      "PostgreSQL",
      "Whisper",
      "Chrome MV3"
    ],
    "features": [
      "Microphone and shared-tab recording",
      "On-device multilingual transcription",
      "Timestamped summaries and meeting minutes",
      "Chrome extension recording and WebM handoff"
    ],
    "github": "https://github.com/yme2096/NotePilot"
  },
  {
    "id": "supportiq",
    "title": "SupportIQ",
    "category": "Customer support SaaS",
    "status": "Public demo",
    "demo": "https://supportiq-frontend-uu7f.onrender.com",
    "description": "A multi-tenant support workspace that answers customer questions from company documents and hands conversations off to agents when needed.",
    "tech": [
      "React",
      "Spring Boot",
      "PostgreSQL",
      "pgvector",
      "WebSocket",
      "Gemini"
    ],
    "features": [
      "Tenant-scoped knowledge and customer chat",
      "Retrieval-augmented answers with citations",
      "Human-agent escalation and ticket assignment",
      "Agent dashboards and company analytics"
    ],
    "github": "https://github.com/yme2096/SupportIQ"
  },
  {
    "id": "vetassist",
    "title": "VetAssist",
    "category": "Veterinary assistance",
    "status": "Restricted demo",
    "demo": "https://vetassist-rc-web.onrender.com/",
    "description": "An English and Telugu livestock health support platform with animal records, guided symptom intake and veterinarian discovery.",
    "tech": [
      "React",
      "Spring Boot",
      "PostgreSQL",
      "Flyway",
      "Docker"
    ],
    "features": [
      "English and Telugu farmer workflows",
      "Farm and animal health records",
      "Rule-based emergency screening",
      "Verified veterinarian directory"
    ],
    "github": "https://github.com/yme2096/VetAssist",
    "notes": "Release-candidate demo. AI assessment depends on provider configuration."
  },
  {
    "id": "applypilot",
    "title": "ApplyPilot",
    "category": "Job application tools",
    "status": "Local • In development",
    "description": "Manage resume versions, discover jobs and track applications in a candidate-controlled workspace.",
    "tech": [
      "React",
      "Spring Boot",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Chrome MV3"
    ],
    "features": [
      "Private resume uploads and version management",
      "Job ingestion from supported sources and feeds",
      "Application tracking and review bundles",
      "Chrome form preparation and optional local AI drafting"
    ],
    "github": "https://github.com/yme2096/ApplyPilot",
    "notes": "Local development build. Live browser-extension behavior on employer sites remains unverified."
  }
]

const categories = ["Real-time communication", "Ecommerce", "Portfolio"]

export default [...featuredProjects, ...existingProjects.map((project, index) => ({
  ...project,
  category: categories[index],
  status: "Public demo",
}))]
