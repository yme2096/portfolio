const skillGroups = [
  ["Languages", ["Java", "JavaScript", "TypeScript", "SQL"]],
  ["Frontend", ["React", "Vite", "Tailwind CSS", "Chrome Manifest V3"]],
  ["Backend and data", ["Spring Boot", "Node.js", "Express", "PostgreSQL", "MySQL", "MongoDB", "Redis", "Flyway"]],
  ["Project technologies", ["REST APIs", "Socket.IO", "WebRTC", "pgvector", "Whisper", "Docker", "Git", "Render", "Vercel"]],
]

export default function About() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-8 sm:py-20">
      <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">About me</h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-300">
        I’m Jayachandra Reddy Mahasamudram, a B.Tech computer science student at KL University. I build Spring Boot APIs and React interfaces, with project experience in relational databases, browser extensions, real-time communication and AI features grounded in application data.
      </p>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-xl font-semibold">Education and certifications</h2>
          <ul className="mt-4 space-y-2 text-slate-300">
            <li>B.Tech, Computer Science and Engineering · KL University · Expected 2028</li>
            <li>Intermediate · 967/1000</li>
            <li>SSC · 578/600</li>
            <li>AWS Certified Solutions Architect – Associate</li>
            <li>ServiceNow CIS–Data Foundations</li>
          </ul>
        </section>
        <section className="rounded-2xl border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-xl font-semibold">Achievements</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
            <li>Solved 100+ data structures and algorithms problems across coding platforms.</li>
            <li>Led a 10-member hackathon team that built a full-stack prototype in 24 hours.</li>
            <li>Built and publicly deployed multiple applications using AI-assisted workflows.</li>
          </ul>
          <a className="mt-4 inline-block text-cyan-200 underline underline-offset-4" href="https://leetcode.com/u/yme2096/">LeetCode profile</a>
        </section>
      </div>
      <h2 className="mb-5 mt-12 text-2xl font-semibold">Technical skills</h2>
      <div className="grid gap-5 md:grid-cols-2">
        {skillGroups.map(([group, skills]) => (
          <section key={group} className="rounded-2xl border border-slate-800 bg-slate-950 p-6">
            <h3 className="font-semibold">{group}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {skills.map((skill) => <li key={skill} className="rounded-md bg-slate-800 px-2.5 py-1 text-sm text-slate-100">{skill}</li>)}
            </ul>
          </section>
        ))}
      </div>
    </section>
  )
}
