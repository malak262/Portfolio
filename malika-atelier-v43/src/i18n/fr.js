const SCHOOL = "École des Hautes Études d’Ingénierie et de Management d’Oujda (EHEIMO)";

export default {
  meta: {
    title: "Malika Zerrouk · Full Stack Developer",
    description:
      "Malika Zerrouk — Full Stack Developer, étudiante ingénieure en Génie Informatique à l’École des Hautes Études d’Ingénierie et de Management d’Oujda (EHEIMO).",
  },
  school: SCHOOL,

  os: {
    brand: "Malika Zerrouk",
    lang: "Langue",
    themeToLight: "Passer au thème clair",
    themeToDark: "Passer au thème sombre",
    themeLight: "Clair",
    themeDark: "Sombre",
    close: "Fermer la fenêtre",
    skip: "Passer l’intro",
  },

  intro: {
    role: "Full Stack Developer",
    tagline: "Du concept au produit, je construis des solutions digitales pensées pour le réel.",
  },

  city: {
    title: "Malika Zerrouk",
    hint: "← → pour marcher · ENTRÉE pour ouvrir",
    hudEnter: "↑ OUVRIR —",
    enter: "↑ Ouvrir",
    left: "◀",
    right: "▶",
    moveLeft: "Aller à gauche",
    moveRight: "Aller à droite",
    buildings: {
      about: { label: "À propos", icon: "🏛️" },
      skills: { label: "Compétences", icon: "📡" },
      projects: { label: "Projets", icon: "💼" },
      experience: { label: "Expérience", icon: "⚡" },
      contact: { label: "Contact", icon: "✉️" },
    },
  },

  window: { subtitle: "", back: "Retour à la ville" },

  nav: {
    home: "Accueil",
    about: "À propos",
    skills: "Compétences",
    projects: "Projets",
    experience: "Expérience",
    contact: "Contact",
    label: "Navigation principale",
  },

  hero: {
    badge: "Disponible · PFE 2027",
    eyebrow: "Du concept au produit, je construis des solutions digitales pensées pour le réel.",
    name: "MALIKA ZERROUK",
    role: "Full Stack Developer",
    stack: "Software Engineering • Full Stack • Cloud • DevOps",
    cta: { projects: "Voir mes projets", contact: "Me contacter", github: "GitHub" },
  },

  about: {
    label: "À propos",
    title: "À propos de moi",
    lead: "Je ne veux pas seulement que mon code fonctionne, je veux qu’il tienne dans le temps.",
    body: [
      "Ce qui me motive, ce sont les problèmes sans réponse toute faite. J’aime comprendre le vrai besoin avant d’écrire la première ligne, travailler en équipe et livrer quelque chose dont je suis fière. J’apprends vite et je ne lâche pas un bug tant que je ne l’ai pas compris. Je prends autant de plaisir sur un backend invisible que sur une interface soignée.",
    ],
    finalLine: "Je cherche un stage où je pourrai contribuer dès le premier jour.",
    pillars: ["Full Stack", "Cloud", "DevOps"],
    qualities: ["Esprit analytique", "Résolution de problèmes", "Travail d’équipe", "Autonomie", "Apprentissage rapide", "Adaptabilité"],
    stats: [
      { n: "2", l: "Stages" },
      { n: "3+", l: "Projets" },
      { n: "20+", l: "Technologies" },
    ],
    certsTitle: "Certifications",
    certs: [
      { icon: "⚡", label: "Java — Basique", org: "HackerRank" },
      { icon: "🔗", label: "REST API — Intermédiaire", org: "HackerRank" },
      { icon: "🗄️", label: "SQL — Avancé", org: "HackerRank" },
    ],
    cards: [
      { icon: "🎓", label: "Formation", value: SCHOOL, sub: "Génie Informatique · dernière année" },
      { icon: "📍", label: "Localisation", value: "Oujda, Maroc" },
      { icon: "✨", label: "Disponibilité", value: "Ouverte au PFE 2027" },
      { icon: "💬", label: "Langues", value: "Arabe · Français · Anglais" },
      { icon: "💻", label: "GitHub", value: "github.com/malak262", href: "https://github.com/malak262" },
      { icon: "🔗", label: "LinkedIn", value: "malika-zerrouk", href: "https://www.linkedin.com/in/malika-zerrouk-0693b9339" },
    ],
    timeline: [
      { y: "2022 — Auj.", s: "EHEIMO", d: "Cycle Ingénieur · Génie Informatique" },
      { y: "2021 — 2022", s: "Lycée", d: "Baccalauréat Sciences Physiques" },
    ],
  },

  skills: {
    label: "Compétences",
    title: "Compétences techniques",
    count: (n) => `${n} technologies · glissez pour explorer`,
    drag: "Faites glisser pour explorer",
    sphereAria: "Sphère interactive des technologies maîtrisées",
    categories: {
      languages: "Langages de programmation",
      frontend: "Frontend",
      backend: "Backend & Frameworks",
      databases: "Bases de données",
      cloud: "Cloud / DevOps",
      tools: "Outils",
      architecture: "Architecture & APIs",
      ai: "IA / Machine Learning",
    },
  },

  projects: {
    label: "Projets",
    title: "Projets sélectionnés",
    subtitle: "Architectures distribuées, produits SaaS et applications métier",
    features: "Fonctionnalités clés",
    github: "GitHub",
    demo: "Démo",
    medicalName: "Plateforme Médicale",
    all: "Voir tous les dépôts GitHub",
    items: {
      yambo: {
        badge: "★ Mis en avant",
        desc: "Écosystème de jeux éducatifs en microservices : jeu Unity 2D, tableau de bord React et communication inter-services via RabbitMQ.",
        features: [
          "Gestion des joueurs, missions et scores",
          "Tableau de bord admin avec génération de quiz par IA",
          "Messagerie asynchrone RabbitMQ entre services",
          "Conteneurisation Docker",
        ],
      },
      teamflow: {
        badge: "★ Mis en avant",
        desc: "Plateforme SaaS de gestion de projets collaboratifs en architecture microservices.",
        features: [
          "Authentification JWT et gestion des accès",
          "Tableau Kanban interactif",
          "Notifications",
          "Déploiement Docker + Nginx",
        ],
      },
      medical: {
        badge: "Public",
        desc: "Gestion complète d’un établissement médical : dossiers patients, rendez-vous, rôles et authentification sécurisée.",
        features: [
          "Dossiers patients et rendez-vous",
          "Rôles médecins / infirmiers / réceptionnistes",
          "Authentification sécurisée",
        ],
      },
    },
  },

  experience: {
    label: "Expérience",
    title: "Parcours professionnel",
    current: "Dernière expérience",
    items: [
      {
        role: "Stagiaire Développement Logiciel — Full Stack",
        company: "3LM Solutions",
        period: "Juillet 2026 – Août 2026",
        bullets: [
          "Conception et développement d’une plateforme web Full Stack (Angular, Spring Boot, MySQL)",
          "Développement et intégration d’API REST avec authentification JWT et gestion des accès",
          "Génération de rapports PDF et intégration d’un système de paiement PayPal",
          "Conteneurisation de l’application avec Docker, en collaboration en binôme",
        ],
        stack: ["Angular", "Spring Boot", "MySQL", "Docker", "JWT", "PayPal API", "REST API"],
      },
      {
        role: "Stagiaire Développement Web & SEO",
        company: "NEXT GITAL SARL",
        period: "Juillet 2025 – Août 2025",
        bullets: [
          "Conception et personnalisation de sites WordPress selon les besoins clients",
          "SEO on-page : recherche de mots-clés, optimisation des balises meta et du contenu",
          "Amélioration UX/UI en collaboration avec les équipes techniques et marketing",
        ],
        stack: ["WordPress", "PHP", "SEO", "HTML/CSS", "UX/UI"],
      },
    ],
  },

  contact: {
    label: "Contact",
    title: "Travaillons ensemble",
    subtitle: "Ouverte au PFE 2027 · Réponse sous 24 h",
    cardTitle: "contact.json",
    status: "disponible",
    seeking: "PFE 2027",
    location: "Oujda, Maroc",
    links: { github: "GitHub", linkedin: "LinkedIn", email: "E-mail" },
    languages: [
      { flag: "MA", name: "Arabe", level: "Langue maternelle" },
      { flag: "FR", name: "Français", level: "Courant" },
      { flag: "GB", name: "Anglais", level: "Courant" },
    ],
    form: {
      title: "Envoyer un message",
      name: "Nom",
      email: "E-mail",
      message: "Message",
      phName: "Votre nom",
      phEmail: "votre@email.com",
      phMessage: "Décrivez votre opportunité…",
      send: "Envoyer le message",
      sending: "Envoi en cours…",
      direct: "E-mail direct",
      success: "Message envoyé ! Réponse sous 24 h.",
      error: "Une erreur est survenue. Écrivez-moi directement à malikazerrouk77@gmail.com.",
      subject: "Nouveau message — Malika Zerrouk",
    },
  },

  footer: { rights: "© 2026 Malika Zerrouk", school: SCHOOL },
};
