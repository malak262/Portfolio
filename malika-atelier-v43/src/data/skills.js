// Données de compétences indépendantes de la langue.
// `icon` = fichier dans public/icons (logo officiel). Sans `icon` : puce texte, jamais de faux logo.
export const SKILL_CATEGORIES = [
  { id: "languages", items: [
    { name: "Java", icon: "java" }, { name: "C#", icon: "csharp" }, { name: "C/C++", icon: "cpp" }, { name: "Python", icon: "python" },
    { name: "PHP", icon: "php" }, { name: "JavaScript", icon: "javascript" }, { name: "TypeScript", icon: "typescript" }, { name: "MATLAB", icon: "matlab" },
  ] },
  { id: "frontend", items: [
    { name: "React", icon: "react" }, { name: "Angular", icon: "angular" }, { name: "HTML5", icon: "html5" }, { name: "CSS3", icon: "css3" }, { name: "Tailwind CSS", icon: "tailwind" },
  ] },
  { id: "backend", items: [
    { name: "Spring Boot", icon: "spring" }, { name: "ASP.NET Core", icon: "dotnet" }, { name: "Symfony", icon: "symfony" },
  ] },
  { id: "databases", items: [
    { name: "MySQL", icon: "mysql" }, { name: "PostgreSQL", icon: "postgresql" }, { name: "SQL Server", icon: "sqlserver" }, { name: "MongoDB", icon: "mongodb" },
  ] },
  { id: "cloud", items: [
    { name: "AWS", icon: "aws" }, { name: "Docker", icon: "docker" }, { name: "Docker Compose", icon: "docker" }, { name: "CI/CD" }, { name: "Linux", icon: "linux" }, { name: "Nginx", icon: "nginx" },
  ] },
  { id: "tools", items: [
    { name: "Git", icon: "git" }, { name: "GitHub", icon: "github" }, { name: "GitLab", icon: "gitlab" }, { name: "Jira", icon: "jira" },
    { name: "Postman", icon: "postman" }, { name: "Maven", icon: "maven" }, { name: "JUnit 5", icon: "junit" },
  ] },
  { id: "architecture", items: [{ name: "REST API" }, { name: "JWT" }, { name: "Microservices" }, { name: "API Gateway" }, { name: "SOLID" }] },
  { id: "ai", items: [
    { name: "LLM APIs" }, { name: "MLP" }, { name: "CNN" }, { name: "SVM" }, { name: "KNN" }, { name: "Random Forest" },
    { name: "AdaBoost" }, { name: "Gradient Boosting" }, { name: "K-Means" }, { name: "DBSCAN" }, { name: "PCA" },
  ] },
];

// Technologies ayant un vrai logo, sans doublon → nœuds de la sphère interactive.
export const SPHERE_SKILLS = (() => {
  const seen = new Set();
  const out = [];
  SKILL_CATEGORIES.forEach((c) => c.items.forEach((s) => {
    if (s.icon && !seen.has(s.icon)) { seen.add(s.icon); out.push(s); }
  }));
  return out;
})();

export const iconUrl = (icon) => `${import.meta.env.BASE_URL}icons/${icon}.svg`;
