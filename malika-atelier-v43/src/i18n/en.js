const SCHOOL = "École des Hautes Études d’Ingénierie et de Management d’Oujda (EHEIMO)";

export default {
  meta: {
    title: "Malika Zerrouk · Full Stack Developer",
    description:
      "Malika Zerrouk — Full Stack Developer, final-year Computer Engineering student at École des Hautes Études d’Ingénierie et de Management d’Oujda (EHEIMO).",
  },
  school: SCHOOL,

  os: {
    brand: "Malika Zerrouk",
    lang: "Language",
    themeToLight: "Switch to light theme",
    themeToDark: "Switch to dark theme",
    themeLight: "Light",
    themeDark: "Dark",
    close: "Close window",
    skip: "Skip intro",
  },

  intro: {
    role: "Full Stack Developer",
    tagline: "From concept to product, I build digital solutions designed for the real world.",
  },

  city: {
    title: "Malika Zerrouk",
    hint: "← → to walk · ENTER to open",
    hudEnter: "↑ OPEN —",
    enter: "↑ Open",
    left: "◀",
    right: "▶",
    moveLeft: "Move left",
    moveRight: "Move right",
    buildings: {
      about: { label: "About", icon: "🏛️" },
      skills: { label: "Skills", icon: "📡" },
      projects: { label: "Projects", icon: "💼" },
      experience: { label: "Experience", icon: "⚡" },
      contact: { label: "Contact", icon: "✉️" },
    },
  },

  window: { subtitle: "", back: "Back to the city" },

  nav: {
    home: "Home",
    about: "About",
    skills: "Skills",
    projects: "Projects",
    experience: "Experience",
    contact: "Contact",
    label: "Main navigation",
  },

  hero: {
    badge: "Available · 2027 final-year project",
    eyebrow: "From concept to product, I build digital solutions designed for the real world.",
    name: "MALIKA ZERROUK",
    role: "Full Stack Developer",
    stack: "Software Engineering • Full Stack • Cloud • DevOps",
    cta: { projects: "View my projects", contact: "Contact me", github: "GitHub" },
  },

  about: {
    label: "About",
    title: "About me",
    lead: "I don't just want my code to work; I want it to stand the test of time.",
    body: [
      "What motivates me are problems without ready-made answers. I like understanding the real need before writing the first line, working as a team, and delivering something I can be proud of. I learn quickly, and I won't let go of a bug until I understand it. I enjoy working on an invisible backend just as much as crafting a polished interface.",
    ],
    finalLine: "I'm looking for an internship where I can contribute from day one.",
    pillars: ["Full Stack", "Cloud", "DevOps"],
    qualities: ["Analytical mind", "Problem solving", "Teamwork", "Autonomy", "Fast learner", "Adaptability"],
    stats: [
      { n: "2", l: "Internships" },
      { n: "3+", l: "Projects" },
      { n: "20+", l: "Technologies" },
    ],
    certsTitle: "Certifications",
    certs: [
      { icon: "⚡", label: "Java — Basic", org: "HackerRank" },
      { icon: "🔗", label: "REST API — Intermediate", org: "HackerRank" },
      { icon: "🗄️", label: "SQL — Advanced", org: "HackerRank" },
    ],
    cards: [
      { icon: "🎓", label: "Education", value: SCHOOL, sub: "Computer Engineering · final year" },
      { icon: "📍", label: "Location", value: "Oujda, Morocco" },
      { icon: "✨", label: "Availability", value: "Open to a 2027 final-year project" },
      { icon: "💬", label: "Languages", value: "Arabic · French · English" },
      { icon: "💻", label: "GitHub", value: "github.com/malak262", href: "https://github.com/malak262" },
      { icon: "🔗", label: "LinkedIn", value: "malika-zerrouk", href: "https://www.linkedin.com/in/malika-zerrouk-0693b9339" },
    ],
    timeline: [
      { y: "2022 — Now", s: "EHEIMO", d: "Engineering Cycle · Computer Engineering" },
      { y: "2021 — 2022", s: "High school", d: "Baccalaureate in Physical Sciences" },
    ],
  },

  skills: {
    label: "Skills",
    title: "Technical Skills",
    count: (n) => `${n} technologies · drag to explore`,
    drag: "Drag to explore",
    sphereAria: "Interactive sphere of technologies",
    categories: {
      languages: "Programming Languages",
      frontend: "Frontend",
      backend: "Backend & Frameworks",
      databases: "Databases",
      cloud: "Cloud / DevOps",
      tools: "Tools",
      architecture: "Architecture & APIs",
      ai: "AI / Machine Learning",
    },
  },

  projects: {
    label: "Projects",
    title: "Selected Projects",
    subtitle: "Distributed architectures, SaaS products and business applications",
    features: "Key features",
    github: "GitHub",
    demo: "Demo",
    medicalName: "Medical Platform",
    all: "View all GitHub repositories",
    items: {
      yambo: {
        badge: "★ Featured",
        desc: "Educational game ecosystem built on microservices: a 2D Unity game, a React dashboard and inter-service communication through RabbitMQ.",
        features: [
          "Player, mission and score management",
          "Admin dashboard with AI-powered quiz generation",
          "Asynchronous RabbitMQ messaging between services",
          "Docker containerisation",
        ],
      },
      teamflow: {
        badge: "★ Featured",
        desc: "SaaS platform for collaborative project management, built on a microservices architecture.",
        features: [
          "JWT authentication and access management",
          "Interactive Kanban board",
          "Notifications",
          "Docker + Nginx deployment",
        ],
      },
      medical: {
        badge: "Public",
        desc: "Complete medical facility management: patient records, appointments, roles and secure authentication.",
        features: [
          "Patient records and appointments",
          "Doctor / nurse / receptionist roles",
          "Secure authentication",
        ],
      },
    },
  },

  experience: {
    label: "Experience",
    title: "Professional Experience",
    current: "Latest experience",
    items: [
      {
        role: "Software Development Intern — Full Stack",
        company: "3LM Solutions",
        period: "July 2026 – August 2026",
        bullets: [
          "Designed and built a Full Stack web platform (Angular, Spring Boot, MySQL)",
          "Developed and integrated REST APIs with JWT authentication and access management",
          "Generated PDF reports and integrated a PayPal payment system",
          "Containerised the application with Docker while working in a pair",
        ],
        stack: ["Angular", "Spring Boot", "MySQL", "Docker", "JWT", "PayPal API", "REST API"],
      },
      {
        role: "Web Development & SEO Intern",
        company: "NEXT GITAL SARL",
        period: "July 2025 – August 2025",
        bullets: [
          "Designed and customised WordPress sites according to client needs",
          "On-page SEO: keyword research, meta tag and content optimisation",
          "UX/UI improvements in collaboration with technical and marketing teams",
        ],
        stack: ["WordPress", "PHP", "SEO", "HTML/CSS", "UX/UI"],
      },
    ],
  },

  contact: {
    label: "Contact",
    title: "Let’s work together",
    subtitle: "Open to a 2027 final-year project · Reply within 24 h",
    cardTitle: "contact.json",
    status: "available",
    seeking: "2027 final-year project",
    location: "Oujda, Morocco",
    links: { github: "GitHub", linkedin: "LinkedIn", email: "Email" },
    languages: [
      { flag: "MA", name: "Arabic", level: "Native" },
      { flag: "FR", name: "French", level: "Fluent" },
      { flag: "GB", name: "English", level: "Fluent" },
    ],
    form: {
      title: "Send a message",
      name: "Name",
      email: "Email",
      message: "Message",
      phName: "Your name",
      phEmail: "your@email.com",
      phMessage: "Describe your opportunity…",
      send: "Send message",
      sending: "Sending…",
      direct: "Direct email",
      success: "Message sent! I’ll reply within 24 h.",
      error: "Something went wrong. Please write to me directly at malikazerrouk77@gmail.com.",
      subject: "New message — Malika Zerrouk",
    },
  },

  footer: { rights: "© 2026 Malika Zerrouk", school: SCHOOL },
};
