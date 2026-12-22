export const profile = {
  name: "Mithilesh S P",
  role: "Software Development Engineer",
  focus: "Full-Stack & Generative AI Systems",
  tagline: "Building software used by thousands — not toy demos.",
  email: "mithileshsrinivasan2007@gmail.com",
  phone: "+91 9894547825",
  links: {
    linkedin: "https://www.linkedin.com/in/mithileshsp/",
    github: "https://github.com/MithileshSP",
    leetcode: "https://leetcode.com/u/Mithil1324/",
    // Place your PDF at public/resume.pdf (recommended for GitHub Pages)
    // OR replace this line with a direct public PDF URL (e.g. Google Drive / Dropbox link).
    resume: `${import.meta.env.BASE_URL}resume.pdf`,
  },
  summary:
    "Full-stack developer focused on scalable, real-world systems: backend architecture, asynchronous processing, and production applications with live users. Solid foundation in API design, system workflows, and end-to-end delivery.",
  education: {
    school: "Bannari Amman Institute of Technology",
    degree: "B.E. Computer Science and Engineering",
    period: "Sept 2024 — Mar 2028",
    cgpa: "8.62",
  },
  status: {
    availability: "Open to Internships",
    learning: ["Java", "Data Structures & Algorithms", "Cybersecurity"],
  },
  stats: [
    { label: "Production Users", value: "7,000+" },
    { label: "Faculty Onboarded", value: "500+" },
    { label: "Projects Shipped", value: "2 major" },
    { label: "Uptime", value: "99.9%" },
    { label: "Current Focus", value: "Java + DSA" },
    { label: "Deploy Stack", value: "Docker + Nginx" },
  ],
}

export const skills = {
  Languages: ["Java", "Go", "Python", "JavaScript", "C/C++"],
  Frontend: ["React", "Next.js", "Tailwind CSS", "Vite", "HTML/CSS"],
  Backend: ["Go (Gin)", "Node.js", "Express.js", "REST APIs"],
  Database: ["MySQL"],
  "DevOps & Deployment": ["Docker", "Nginx", "Git/GitHub", "Postman", "Vercel", "Render"],
  "AI / GenAI": ["Gemini API", "Prompt Engineering", "LLM Integration"],
}

export const experience = [
  { year: "2024", tag: "milestone", title: "Started Engineering", detail: "Began B.E. CSE at Bannari Amman Institute of Technology." },
  { year: "2025", tag: "shipped", title: "Designed & Built COE Portal", detail: "Architected and shipped the COE Question Paper Management System end-to-end, alone." },
  { year: "2025", tag: "deploy", title: "Production Deployment", detail: "Deployed to a self-hosted Ubuntu server with Docker + Nginx reverse proxy." },
  { year: "2025 – 2026", tag: "scale", title: "Maintaining Live Users", detail: "Own troubleshooting, performance tuning, and user support for 7,000+ live users." },
  { year: "2026", tag: "focus", title: "Placement Preparation", detail: "Deepening Java, Data Structures & Algorithms, and Cybersecurity for SDE internship readiness." },
]

export const lab = [
  { title: "Worker Pools & Bounded Queues", tag: "Concurrency", status: "Active", note: "Studying backpressure strategies for async job systems in Go." },
  { title: "Docker Networking", tag: "DevOps", status: "Active", note: "Bridge networks, reverse proxy routing, and multi-container service discovery." },
  { title: "Java Collections Internals", tag: "Java", status: "Active", note: "HashMap, TreeMap, and concurrent collection internals for DSA prep." },
  { title: "Reverse Proxy Configuration", tag: "Infra", status: "Notes", note: "Nginx routing, SSL termination, and zero-downtime deploys." },
  { title: "Prompt Engineering Patterns", tag: "GenAI", status: "Exploring", note: "Structured prompting and response-formatting strategies for the Gemini API." },
  { title: "Cybersecurity Fundamentals", tag: "Security", status: "In progress", note: "Threat modeling and secure API design notes, in progress." },
]
