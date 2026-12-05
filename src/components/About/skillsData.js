/**
 * Devuelve las categorías de habilidades técnicas con sus títulos traducidos.
 * Solo incluye tecnologías verificables en proyectos o experiencia real.
 *
 * @param {Function} t - Función de traducción de i18next.
 * @returns {Array<{id: string, title: string, icon: string, featured?: boolean, items: Array<{name: string, core?: boolean}>}>} Categorías de habilidades.
 */
export function getSkillCategories(t) {
  return [
    {
      id: "backend-data",
      icon: "server",
      title: t("skills.categories.backend_data"),
      items: [
        { name: "Java", core: true },
        { name: "Spring Boot", core: true },
        { name: "Python", core: true },
        { name: "Django", core: true },
        { name: "PostgreSQL", core: true },
        { name: "APIs REST" },
        { name: "Celery" },
        { name: "Redis" },
        { name: "MongoDB" },
        { name: "ETL" },
        { name: "Pandas / NumPy" },
      ],
    },
    {
      id: "security",
      icon: "shield",
      featured: true,
      title: t("skills.categories.security"),
      items: [
        { name: "CyberArk PAM", core: true },
        { name: "RBAC", core: true },
        { name: "LDAP" },
        { name: t("skills.items.least_privilege") },
        { name: t("skills.items.credential_rotation") },
        { name: "Firestore Security Rules" },
        { name: "Cortex XDR / Proofpoint (APIs)" },
      ],
    },
    {
      id: "frontend",
      icon: "layout",
      title: t("skills.categories.frontend"),
      items: [
        { name: "React", core: true },
        { name: "TypeScript", core: true },
        { name: "JavaScript" },
        { name: "Tailwind CSS" },
        { name: "Thymeleaf" },
      ],
    },
    {
      id: "devops-testing",
      icon: "container",
      title: t("skills.categories.devops_testing"),
      items: [
        { name: "Docker", core: true },
        { name: "GitHub Actions (CI/CD)", core: true },
        { name: "pytest", core: true },
        { name: "Docker Compose" },
        { name: "Nginx" },
        { name: "Gunicorn" },
        { name: "Linux" },
        { name: "Git" },
        { name: "JUnit" },
        { name: "Mockito" },
      ],
    },
  ];
}
