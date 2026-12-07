import { useEffect, useMemo, useRef, useState } from 'react';
import { useApp } from './context/AppContext.jsx';
import { PROJECTS } from './data/projects.js';
import { SKILL_CATEGORIES, iconUrl } from './data/skills.js';

const EMAIL = 'malikazerrouk77@gmail.com';
const GITHUB = 'https://github.com/malak262';
const LINKEDIN = 'https://www.linkedin.com/in/malika-zerrouk-0693b9339';
const PAGES = ['work', 'expertise', 'about', 'journey', 'contact'];

const UI = {
  fr: {
    nav: ['Projets', 'Expertise', 'À propos', 'Parcours', 'Contact'],
    available: 'Recherche un stage PFE · Février 2027',
    introLabel: 'Développeuse Full Stack',
    introSkip: 'Passer',
    heroOver: 'Développeuse Full Stack · Génie informatique',
    heroTag: 'La technique au service de ce qui compte.',
    heroDesc: 'Je transforme des problèmes complexes en expériences numériques intuitives, performantes et pensées pour le réel.',
    seeProjects: 'Découvrir mon travail',
    letsTalk: 'Discutons ensemble',
    scroll: 'Défiler pour explorer',
    look: 'Concevoir avec intention.',
    capabilities: 'Ce que je fais',
    capEyebrow: '01 / EXPERTISE',
    capSub: 'De l’idée à la mise en production, chaque détail compte.',
    services: [
      { number: '01', title: 'Développement Full Stack', desc: 'Des interfaces réactives aux API sécurisées : je construis des applications cohérentes, solides et faciles à faire évoluer.', tags: ['React / Angular', 'Java / Spring Boot', 'ASP.NET Core'] },
      { number: '02', title: 'Architecture & APIs', desc: 'Structurer le code et les échanges entre services pour obtenir des solutions maintenables et réellement fiables.', tags: ['REST / JWT', 'Microservices', 'SQL / NoSQL'] },
      { number: '03', title: 'Cloud & delivery', desc: 'Donner vie aux applications au-delà du code, avec une attention particulière au déploiement et aux bonnes pratiques.', tags: ['Docker', 'CI / CD', 'Git / Linux'] },
    ],
    workEye: '02 / PROJETS SÉLECTIONNÉS',
    workTitle: 'Du concept',
    workTitleAccent: 'au concret.',
    workIntro: 'Une sélection de projets où architecture, expérience utilisateur et résolution de problèmes se rencontrent.',
    projectView: 'Explorer le projet',
    projectFeatured: 'PROJET PHARE',
    projectCat: ['Éducation · Microservices', 'SaaS · Collaboration', 'Gestion · Santé'],
    projectNames: { yambo: 'Yambo', teamflow: 'TeamFlow', medical: 'Plateforme médicale' },
    repoNote: 'Profil GitHub',
    allRepos: 'Découvrir mes dépôts GitHub',
    expertiseEye: '03 / TECHNOLOGIES',
    skillsTitle: 'Ma boîte à outils.',
    skillsSub: 'Une palette technique au service d’une seule idée : créer des solutions qui fonctionnent et qui durent.',
    aboutEye: '04 / À PROPOS',
    aboutTitle: 'Derrière le code,',
    aboutAccent: 'il y a une intention.',
    aboutLine: 'Je ne veux pas seulement que mon code fonctionne, je veux qu’il tienne dans le temps.',
    journeyEye: '05 / PARCOURS',
    journeyTitle: 'En constante',
    journeyAccent: 'évolution.',
    timelineTitle: 'Expérience & formation',
    contactEye: '06 / CONTACT',
    contactTitle: 'Créons quelque chose',
    contactAccent: 'de remarquable.',
    contactIntro: 'Une idée, une opportunité de stage ou simplement envie d’échanger ? Je serai ravie de vous lire.',
    name: 'Votre nom', mail: 'Votre adresse e-mail', message: 'Votre message', send: 'Envoyer le message', sending: 'Envoi…', success: 'Merci ! Votre message a bien été envoyé.', error: 'Envoi impossible. Vous pouvez me contacter directement par e-mail.',
    emailDirect: 'Ou écrivez-moi directement',
    menu: 'Menu', close: 'Fermer',
    backTop: 'Retour en haut',
    foot: 'Conçu avec intention.',
    based: 'Oujda, Maroc',
    light: 'Activer le thème clair', dark: 'Activer le thème sombre', replay: 'Revoir l’introduction', heroHello: 'Bonjour, je suis', topIndex: 'Index', openDetails: 'Voir les détails', returnTop: 'Retour en haut',
  },
  en: {
    nav: ['Work', 'Expertise', 'About', 'Journey', 'Contact'],
    available: 'Seeking a final-year internship · February 2027',
    introLabel: 'Full Stack Developer', introSkip: 'Skip',
    heroOver: 'Full Stack Developer · Computer Engineering',
    heroTag: 'Engineering with purpose. Building to last.',
    heroDesc: 'I turn complex problems into intuitive, high-performing digital experiences designed for the real world.',
    seeProjects: 'Explore my work', letsTalk: "Let’s connect", scroll: 'Scroll to explore',
    look: 'Designed with intent.',
    capabilities: 'What I do', capEyebrow: '01 / EXPERTISE', capSub: 'From first idea to production, every detail matters.',
    services: [
      { number: '01', title: 'Full Stack Development', desc: 'From responsive interfaces to secure APIs: building coherent, reliable, and maintainable applications.', tags: ['React / Angular', 'Java / Spring Boot', 'ASP.NET Core'] },
      { number: '02', title: 'Architecture & APIs', desc: 'Structuring code and service communication for software designed to remain reliable as it grows.', tags: ['REST / JWT', 'Microservices', 'SQL / NoSQL'] },
      { number: '03', title: 'Cloud & delivery', desc: 'Bringing projects beyond the code with a strong focus on deployment and good engineering practices.', tags: ['Docker', 'CI / CD', 'Git / Linux'] },
    ],
    workEye: '02 / SELECTED WORK', workTitle: 'From idea', workTitleAccent: 'to impact.',
    workIntro: 'Selected projects where architecture, user experience and practical problem solving come together.',
    projectView: 'Explore project', projectFeatured: 'FEATURED', projectCat: ['Education · Microservices', 'SaaS · Collaboration', 'Management · Healthcare'],
    projectNames: { yambo: 'Yambo', teamflow: 'TeamFlow', medical: 'Healthcare platform' }, repoNote: 'GitHub profile', allRepos: 'See all my GitHub repositories',
    expertiseEye: '03 / TECHNOLOGIES', skillsTitle: 'My toolkit.', skillsSub: 'A growing set of tools with one purpose: build software that works and lasts.',
    aboutEye: '04 / ABOUT', aboutTitle: 'Behind the code,', aboutAccent: 'there is intention.',
    aboutLine: 'I do not just want my code to work. I want it to stand the test of time.',
    journeyEye: '05 / EXPERIENCE', journeyTitle: 'Always', journeyAccent: 'evolving.', timelineTitle: 'Experience & education',
    contactEye: '06 / CONTACT', contactTitle: "Let’s make something", contactAccent: 'remarkable.',
    contactIntro: 'A project, an internship opportunity or simply a conversation? I would love to hear from you.',
    name: 'Your name', mail: 'Your email address', message: 'Your message', send: 'Send message', sending: 'Sending…', success: 'Thank you! Your message has been sent.', error: 'Could not send the message. Please email me directly.',
    emailDirect: 'Or reach me directly', menu: 'Menu', close: 'Close', backTop: 'Back to top',
    foot: 'Designed with intention.', based: 'Oujda, Morocco',
    light: 'Switch to light theme', dark: 'Switch to dark theme', replay: 'Replay introduction', heroHello: 'Hello, I am', topIndex: 'Index', openDetails: 'See project details', returnTop: 'Back to top',
  },
};

function Arrow({ diagonal = true, size = 18 }) {
  return diagonal ? <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 19 19 5M7 5h12v12" /></svg> : <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7" /></svg>;
}

function Intro({ onDone, l }) {
  const [leaving, setLeaving] = useState(false);
  const timers = useRef([]);
  const finishing = useRef(false);
  const finish = () => {
    if (finishing.current) return;
    finishing.current = true;
    setLeaving(true);
    timers.current.push(window.setTimeout(onDone, 540));
  };
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const id = window.setTimeout(finish, reduced ? 300 : 2700);
    const handleKey = (e) => { if (e.key === 'Escape') finish(); };
    window.addEventListener('keydown', handleKey);
    return () => { window.clearTimeout(id); timers.current.forEach(window.clearTimeout); window.removeEventListener('keydown', handleKey); };
  }, []);
  return <div className={`intro-screen ${leaving ? 'intro-leave' : ''}`} aria-label={l.introLabel} role="dialog">
    <div className="intro-top"><span className="intro-mark">01 / 06</span><span>{l.introLabel}</span><button type="button" onClick={finish}>{l.introSkip} ↗</button></div>
    <div className="intro-display" aria-label="Malika Zerrouk"><span className="intro-reveal"><strong>MALIKA</strong></span><span className="intro-reveal intro-reveal-last"><strong>ZERROUK<span className="intro-period">.</span></strong></span></div>
    <div className="intro-tracer" aria-hidden="true"><span /></div><div className="intro-light-orb" aria-hidden="true"/><div className="intro-orbit-fine" aria-hidden="true"/>
    <span className="intro-bottom">FULL STACK DEVELOPMENT · 2027</span>
    <div className="intro-door intro-door-left" /><div className="intro-door intro-door-right" />
  </div>;
}

function Header({ l, lang, setLang, isDark, toggleTheme, menuOpen, setMenuOpen, activeSection }) {
  return <header className="site-header">
    <a href="#home" className="wordmark" onClick={() => setMenuOpen(false)} aria-label="Malika Zerrouk, accueil">Malika Zerrouk</a>
    <nav className={`header-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Navigation">
      {PAGES.map((id, i) => <a key={id} href={`#${id}`} aria-current={activeSection===id ? "location" : undefined} onClick={() => setMenuOpen(false)}>{l.nav[i]}</a>)}
    </nav>
    <div className="header-actions">
      <div className="language-switch" aria-label={lang === "fr" ? "Langue" : "Language"} role="group"><button type="button" onClick={() => setLang('fr')} aria-pressed={lang === 'fr'}>FR</button><span>/</span><button type="button" onClick={() => setLang('en')} aria-pressed={lang === 'en'}>EN</button></div>
      <button type="button" className="theme-switch" onClick={toggleTheme} aria-label={isDark ? l.light : l.dark} title={isDark ? l.light : l.dark}>{isDark ? '☼' : '☾'}</button>
      <a href="#contact" className="header-contact" aria-label={l.nav[4]}><Arrow /></a>
      <button className="mobile-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? l.close : l.menu} aria-expanded={menuOpen}><span /><span /></button>
    </div>
  </header>;
}

function SatinSculpture() {
  return <div className="sculpture" aria-hidden="true">
    <div className="sculpture-glow" />
    <div className="sculpture-orbit sculpture-orbit-a" />
    <div className="sculpture-orbit sculpture-orbit-b" />
    <svg viewBox="0 0 680 600" className="sculpture-svg" xmlns="http://www.w3.org/2000/svg" role="presentation">
      <defs>
        <linearGradient id="satinMain" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#f1c4cb"/><stop offset=".27" stopColor="#a66391"/><stop offset=".49" stopColor="#f9e9e1"/><stop offset=".7" stopColor="#714264"/><stop offset="1" stopColor="#e2a4b4"/></linearGradient>
        <linearGradient id="satinEdge" x1=".18" y1="0" x2=".88" y2="1"><stop stopColor="#fff7f1"/><stop offset=".24" stopColor="#d7a9c0"/><stop offset=".58" stopColor="#8c557b"/><stop offset="1" stopColor="#ffe7df"/></linearGradient>
        <radialGradient id="satinCore"><stop stopColor="#fff6f2"/><stop offset=".4" stopColor="#c79bae"/><stop offset=".8" stopColor="#654061"/><stop offset="1" stopColor="#362039"/></radialGradient>
        <filter id="shapeShadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="25" stdDeviation="22" floodColor="#5b234c" floodOpacity=".28" /></filter>
      </defs>
      <g className="sculpture-shape" filter="url(#shapeShadow)">
        <path d="M373 85C464 84 550 151 538 230c-12 79-125 94-149 169-24 74 60 145 5 160-78 22-201-54-245-137-38-74 30-106 78-151 41-38 29-75 51-121 20-45 56-63 95-65Z" fill="url(#satinMain)" />
        <path d="M293 105C345 119 304 203 260 256c-36 45-83 73-53 130 42 83 168 102 215 139-83-3-198-45-242-105-64-87-16-139 31-176 68-55 47-118 82-139Z" fill="url(#satinEdge)" opacity=".85" />
        <path d="M405 106c100 49 86 140 16 191-75 54-119 82-93 157 18 52 47 59 56 72-80-21-124-79-130-130-9-70 78-113 110-174 24-44 13-88 41-116Z" fill="url(#satinCore)" opacity=".5" />
        <path d="M376 113c-27 17-24 76-61 120-38 44-112 67-113 133-1 50 40 77 84 99" fill="none" stroke="#fff6ef" strokeWidth="13" strokeLinecap="round" opacity=".55" />
      </g>
      <g className="sculpture-spark"><circle cx="169" cy="148" r="5" fill="#c9799c"/><circle cx="538" cy="360" r="4" fill="#b47196"/><path d="M534 124v22m-11-11h22" stroke="#ad7799" strokeWidth="2"/><path d="M155 458v16m-8-8h16" stroke="#ad7799" strokeWidth="1.5"/></g>
    </svg>
    <div className="sculpture-label">Thoughtful by <em>design.</em></div>
  </div>;
}

function Hero({ l, replay }) {
  return <section className="hero-section" id="home">
    <div className="hero-topline"><span className="section-kicker"><span className="dot-live" />{l.available}</span><span className="hero-location">OUJDA, MOROCCO <span>↗</span></span></div>
    <div className="hero-heading-wrap"><div className="hero-super">{l.heroHello}</div><h1 className="hero-heading"><span className="hero-h-line"><span>MALIKA</span></span><span className="hero-h-line hero-h-line-second"><span>ZERROUK<span className="hero-dot">.</span></span></span></h1><span className="hero-signature-line" aria-hidden="true" /></div>
    <div className="hero-bottom-grid">
      <div className="hero-intro-text"><span className="mini-label">— {l.heroOver}</span><p>{l.heroTag}</p><span className="hero-summary">{l.heroDesc}</span><div className="hero-buttons"><a href="#work" className="button-pill button-dark">{l.seeProjects}<Arrow /></a><a href="#contact" className="round-arrow" aria-label={l.letsTalk}><Arrow size={22} /></a></div></div>
      <div className="hero-artwork"><SatinSculpture /></div>
    </div>
    <div className="hero-bottom-line"><button className="replay" type="button" onClick={replay}>↺ &nbsp; {l.replay}</button><span>{l.scroll} <span aria-hidden="true">↓</span></span><span>01 / 06</span></div>
  </section>;
}

function Eyebrow({ children, light = false }) { return <div className={`eyebrow ${light ? 'eyebrow-light' : ''}`}><span className="eyebrow-line" />{children}</div>; }

function Expertise({ l }) {
  return <section className="expertise-section section-pad" id="expertise">
    <div className="section-top"><Eyebrow>{l.capEyebrow}</Eyebrow><span className="right-micro">THOUGHTFUL DESIGN — CLEAN CODE</span></div>
    <div className="section-intro-grid" data-reveal><h2 className="display-title">{l.capabilities}<span className="display-period">.</span></h2><p>{l.capSub}</p></div>
    <div className="service-list">{l.services.map((s, i) => <article className="service-row" key={s.number} data-reveal><div className="service-num">({s.number})</div><div className="service-detail"><h3>{s.title}</h3><p>{s.desc}</p><div className="service-tags">{s.tags.map(x => <span key={x}>{x}</span>)}</div></div><div className="service-symbol">{['✳','↗','◈'][i]}</div></article>)}</div>
  </section>;
}

const ProjectArt = ({ id }) => {
  if (id === 'yambo') return <div className="project-art art-yambo" aria-hidden="true"><div className="art-sun"/><div className="art-stars">✦ &nbsp; ✳ &nbsp; ✦</div><div className="art-yambo-name">YAMBO<span>!</span></div><div className="art-bubble bubble-1"/><div className="art-bubble bubble-2"/><div className="art-corner">LEARN / PLAY / GROW</div><div className="art-dotlines"/></div>;
  if (id === 'teamflow') return <div className="project-art art-teamflow" aria-hidden="true"><div className="team-board"><div className="team-board-top"><span>◉ teamflow</span><span>＋&nbsp; ● ● ●</span></div><div className="team-columns">{[['TO DO','Define architecture','Create user stories'],['IN PROGRESS','Authentication API','Frontend components'],['DONE ✓','Database models','Deployment setup']].map((col,i)=><div className="team-col" key={i}><div className="team-col-title"><i/>{col[0]}</div><div className="team-ticket">{col[1]}<small>▰▰▱</small></div><div className="team-ticket">{col[2]}<small>▰▱▱</small></div></div>)}</div></div><span className="team-float">✓ &nbsp; Ship together</span></div>;
  return <div className="project-art art-medical" aria-hidden="true"><div className="medical-cross">✳</div><div className="medical-ui"><div className="medical-sidebar"><span>✚</span><i/><i/><i/></div><div className="medical-content"><span>Patient Overview</span><div className="medical-dots"><i/><i/><i/></div><div className="medical-bars"><i/><i/><i/><i/><i/><i/><i/></div><div className="medical-lines"><i/><i/><i/></div></div></div><div className="medical-corner">CARE / TECH / TRUST</div></div>;
};

function Projects({ l, t }) {
  return <section className="projects-section section-pad" id="work">
    <div className="section-top"><Eyebrow light>{l.workEye}</Eyebrow><span className="right-micro">2024 — 2026</span></div>
    <div className="projects-heading" data-reveal><h2 className="display-title">{l.workTitle}<br/><em>{l.workTitleAccent}</em></h2><p>{l.workIntro}</p></div>
    <div className="project-grid">{PROJECTS.map((project, i) => <article className={`project-card project-card-${i + 1}`} key={project.id} data-reveal><div className="project-top"><span>{String(i+1).padStart(2,'0')} / 03</span><span>{project.year}</span></div><div className="project-art-link" role="img" aria-label={`${l.projectNames[project.id]} — aperçu graphique du projet`}><ProjectArt id={project.id}/></div><div className="project-info"><div><span className="project-category">{l.projectCat[i]}</span><h3>{l.projectNames[project.id]}</h3></div><p>{t.projects.items[project.id].desc}</p></div><details className="project-details"><summary>{l.openDetails}<span aria-hidden="true">＋</span></summary><ul>{t.projects.items[project.id].features.map((f,idx)=><li key={idx}>{f}</li>)}</ul></details><div className="project-stack">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div></article>)}</div>
    <div className="project-end"><a href={GITHUB} target="_blank" rel="noreferrer">{l.allRepos}<Arrow /></a></div>
  </section>;
}

function SkillMarquee({ items, reversed=false }) {
  return <div className={`marquee-line ${reversed?'marquee-reverse':''}`} aria-hidden="true"><div className="marquee-track">{[0,1].map(key => <div className="marquee-group" key={key}>{items.map((x,i)=><span key={`${x}-${i}`}>{x}<i>✳</i></span>)}</div>)}</div></div>;
}

function Skills({ l, t }) {
  const highlight = useMemo(() => ['React','Angular','Spring Boot','Java','Python','Docker','TypeScript','ASP.NET Core','MySQL','Symfony','Git','JWT'], []);
  return <section className="skills-section section-pad" id="skills">
    <div className="section-top"><Eyebrow>{l.expertiseEye}</Eyebrow><span className="right-micro">BUILD / LEARN / REPEAT</span></div>
    <div className="skills-header" data-reveal><h2 className="display-title">{l.skillsTitle}</h2><p>{l.skillsSub}</p></div>
    <SkillMarquee items={highlight.slice(0,6)}/><SkillMarquee items={highlight.slice(6)} reversed/>
    <div className="skills-categories">{SKILL_CATEGORIES.map((category,i)=><div className="skill-category" key={category.id} data-reveal><div className="skill-cat-head"><span>0{i+1} — {t.skills.categories[category.id]}</span><span>({category.items.length})</span></div><div className="skill-chip-list">{category.items.map(skill=><span className="skill-chip" key={skill.name}>{skill.icon&&<img src={iconUrl(skill.icon)} alt="" loading="lazy"/>}{skill.name}</span>)}</div></div>)}</div>
  </section>;
}

function About({ l, t }) {
  return <section className="about-section section-pad" id="about"><div className="section-top"><Eyebrow>{l.aboutEye}</Eyebrow><span className="right-micro">THE PERSON BEHIND THE PIXELS</span></div><div className="about-grid"><div className="about-heading" data-reveal><h2 className="display-title">{l.aboutTitle}<br/><em>{l.aboutAccent}</em></h2><div className="about-seal"><span>CURIOUS BY NATURE</span><b>✳</b><span>CREATIVE BY DESIGN</span></div></div><div className="about-body" data-reveal><blockquote>“{t.about.lead}”</blockquote>{t.about.body.map((p,i)=><p key={i}>{p}</p>)}<strong>{t.about.finalLine}</strong><div className="about-pillars">{t.about.pillars.map(x=><span key={x}>{x}</span>)}</div><div className="about-qualities">{t.about.qualities.map(x=><span key={x}>{x}</span>)}</div><div className="about-facts"><div><span>01</span>{t.school}</div><div><span>02</span>{l.based}</div><div><span>03</span>FR / EN / AR</div></div><div className="about-certifications"><h3>{t.about.certsTitle}</h3>{t.about.certs.map(c=><div key={c.label}>{c.icon} &nbsp; <strong>{c.label}</strong> — {c.org}</div>)}</div></div></div></section>;
}

function Journey({ l, t }) {
  const experiences = t.experience.items;
  return <section className="journey-section section-pad" id="journey"><div className="section-top"><Eyebrow>{l.journeyEye}</Eyebrow><span className="right-micro">THE STORY SO FAR</span></div><div className="journey-intro" data-reveal><h2 className="display-title">{l.journeyTitle}<br/><em>{l.journeyAccent}</em></h2><p>{l.timelineTitle}</p></div><div className="timeline">{experiences.map((exp,i)=><article className="timeline-item" key={`${exp.company}-${i}`} data-reveal><span className="timeline-marker">{String(i+1).padStart(2,'0')}</span><div className="timeline-period">{exp.period}</div><div className="timeline-content"><h3>{exp.company}</h3><h4>{exp.role}</h4><ul>{exp.bullets?.map((line,index)=><li key={index}>{line}</li>)}</ul><div className="timeline-tags">{exp.stack?.map(x=><span key={x}>{x}</span>)}</div></div></article>)}<article className="timeline-item" data-reveal><span className="timeline-marker">{String(experiences.length+1).padStart(2,'0')}</span><div className="timeline-period">2022 — 2027</div><div className="timeline-content"><h3>EHEIMO</h3><h4>{t.about.cards[0].sub}</h4><p>{t.school}</p></div></article><article className="timeline-item" data-reveal><span className="timeline-marker">{String(experiences.length+2).padStart(2,'0')}</span><div className="timeline-period">2021 — 2022</div><div className="timeline-content"><h3>{t.about.timeline[1]?.s}</h3><h4>{t.about.timeline[1]?.d}</h4></div></article></div></section>;
}

function Contact({ l }) {
  const [form, setForm] = useState({name:'',email:'',message:'',botField:''});
  const [status, setStatus] = useState('idle');
  const submit = async (event) => {
    event.preventDefault();
    if (form.botField) return;
    setStatus('sending');
    const values = new URLSearchParams({ 'form-name':'contact-malika', name:form.name, email:form.email, message:form.message, 'bot-field':form.botField });
    try {
      const response = await fetch('/', {method:'POST', headers:{'Content-Type':'application/x-www-form-urlencoded'}, body: values.toString()});
      if (!response.ok) throw new Error('Form submission failed');
      setStatus('success');
      setForm({name:'',email:'',message:'',botField:''});
    } catch { setStatus('error'); }
  };
  return <section className="contact-section section-pad" id="contact"><div className="section-top"><Eyebrow light>{l.contactEye}</Eyebrow><span className="right-micro">LET'S CONNECT</span></div><div className="contact-grid"><div className="contact-copy" data-reveal><h2 className="display-title">{l.contactTitle}<br/><em>{l.contactAccent}</em></h2><p>{l.contactIntro}</p><a className="contact-big-link" href={`mailto:${EMAIL}`}>{EMAIL} <Arrow size={24}/></a><div className="contact-socials"><a href="tel:+212703610348">+212 703 610 348 <Arrow size={16}/></a><a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn <Arrow size={16}/></a><a href={GITHUB} target="_blank" rel="noreferrer">GitHub <Arrow size={16}/></a></div></div><form className="contact-form" data-reveal name="contact-malika" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={submit}><input type="hidden" name="form-name" value="contact-malika"/><label className="honeypot">Don't fill this field<input name="bot-field" tabIndex="-1" autoComplete="off" value={form.botField} onChange={e=>setForm({...form,botField:e.target.value})}/></label><label>{l.name}<input required name="name" autoComplete="name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Jane Doe"/></label><label>{l.mail}<input required type="email" name="email" autoComplete="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="jane@exemple.com"/></label><label>{l.message}<textarea required name="message" rows="4" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Bonjour Malika…"/></label><button type="submit" className="send-button" disabled={status==='sending'}>{status==='sending'?l.sending:l.send}<Arrow /></button><p className="form-feedback" role="status" aria-live="polite">{status==='success'?l.success:status==='error'?l.error:''}</p></form></div><footer className="site-footer"><span>© {new Date().getFullYear()} Malika Zerrouk</span><span>{l.foot}</span><a href="#home">{l.backTop} ↑</a></footer></section>;
}

export default function App() {
  const { lang, setLang, t, isDark, toggleTheme } = useApp();
  const l = UI[lang] || UI.fr;
  const [intro, setIntro] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('');
  useEffect(() => {
    document.title = 'Malika Zerrouk — Full Stack Developer';
    const onScroll = () => { const max = document.documentElement.scrollHeight - window.innerHeight; setScrollProgress(max > 0 ? window.scrollY / max * 100 : 0); };
    window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach(node=>node.classList.add('is-visible')); return;
    }
    const obs = new IntersectionObserver(entries=>entries.forEach(entry=>{ if(entry.isIntersecting){entry.target.classList.add('is-visible');obs.unobserve(entry.target);} }),{threshold:0.09,rootMargin:'0px 0px -30px 0px'});
    nodes.forEach(node=>obs.observe(node));
    return () => obs.disconnect();
  }, [lang]);
  useEffect(() => {
    const sections = PAGES.map(id => document.getElementById(id)).filter(Boolean);
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActiveSection(entry.target.id); });
    }, { rootMargin: '-25% 0px -65% 0px', threshold: 0 });
    sections.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = event => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);
  useEffect(() => { document.body.style.overflow = intro ? 'hidden' : ''; return () => { document.body.style.overflow=''; }; }, [intro]);
  return <>
    <div className="scroll-progress" style={{width:`${scrollProgress}%`}} aria-hidden="true"/>
    <Header l={l} lang={lang} setLang={setLang} isDark={isDark} toggleTheme={toggleTheme} menuOpen={menuOpen} setMenuOpen={setMenuOpen} activeSection={activeSection}/>
    <main>
      <Hero l={l} replay={()=>{window.scrollTo({top:0,behavior:'auto'});setIntro(true);}}/>
      <Expertise l={l}/>
      <Projects l={l} t={t}/>
      <Skills l={l} t={t}/>
      <About l={l} t={t}/>
      <Journey l={l} t={t}/>
      <Contact l={l}/>
    </main>
    <a href="#home" className={`floating-top ${scrollProgress > 12 ? "is-visible" : ""}`} aria-label={l.returnTop}><span>↑</span></a>
    {intro && <Intro key="intro" l={l} onDone={()=>setIntro(false)}/>}
  </>;
}
