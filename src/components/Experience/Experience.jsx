import { useState } from "react";
import { useTranslation } from "react-i18next";
import "./Experience.css";
import Card from "@/components/Card/Card";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { trackEvent } from "@/utils/analytics";

// Importar logos de empresas/universidades
import nttdataLogo from "@/assets/logos/nttdata.svg";
import pamesaLogo from "@/assets/logos/pamesa.png";
import milanoLogo from "@/assets/logos/unimi.png";
import ujiLogo from "@/assets/logos/uji.png";

/**
 * Icono de maletín vectorizado para hitos laborales.
 *
 * @returns {JSX.Element} Icono SVG.
 */
const BriefcaseIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="timeline-icon"
  >
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);

/**
 * Icono de birrete vectorizado para hitos académicos.
 *
 * @returns {JSX.Element} Icono SVG.
 */
const GraduationCapIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="timeline-icon"
  >
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
  </svg>
);

/**
 * Componente de Experiencia y Educación (Timeline Interactivo).
 * Muestra el historial profesional y educativo de forma unificada y cronológica.
 * Permite filtrar por tipo de hito y cuenta con micro-interacciones en hover.
 *
 * @returns {JSX.Element} La sección de experiencia y educación interactiva.
 */
function Experience() {
  const sectionRef = useIntersectionObserver();
  const { t } = useTranslation();
  const [filter, setFilter] = useState("work");

  const handleFilterChange = (selectedFilter) => {
    setFilter(selectedFilter);
    trackEvent("filter_timeline", { filter: selectedFilter });
  };
  const [hoveredId, setHoveredId] = useState(null);

  // Datos cronológicos de traducción dinámica
  const timelineData = [
    {
      id: "master",
      type: "education",
      title: t("experience.titles.master"),
      institution: t("experience.institutions.master"),
      period: t("experience.periods.master"),
      description: t("experience.descriptions.master"),
      logo: ujiLogo,
    },
    {
      id: "cyberark",
      type: "education",
      title: t("experience.titles.cyberark"),
      institution: t("experience.institutions.cyberark"),
      period: t("experience.periods.cyberark"),
      description: t("experience.descriptions.cyberark"),
      logo: nttdataLogo,
    },
    {
      id: "pamesa",
      type: "work",
      title: t("experience.titles.pamesa"),
      institution: t("experience.institutions.pamesa"),
      period: t("experience.periods.pamesa"),
      description: t("experience.descriptions.pamesa"),
      logo: pamesaLogo,
    },
    {
      id: "milano",
      type: "education",
      title: t("experience.titles.milano"),
      institution: t("experience.institutions.milano"),
      period: t("experience.periods.milano"),
      description: t("experience.descriptions.milano"),
      logo: milanoLogo,
    },
    {
      id: "industria",
      type: "work",
      title: t("experience.titles.industria"),
      institution: t("experience.institutions.industria"),
      period: t("experience.periods.industria"),
      description: t("experience.descriptions.industria"),
    },
    {
      id: "uji",
      type: "education",
      title: t("experience.titles.uji"),
      institution: t("experience.institutions.uji"),
      period: t("experience.periods.uji"),
      description: t("experience.descriptions.uji"),
      logo: ujiLogo,
    },
  ];

  return (
    <section className="section-card" id="experience" ref={sectionRef}>
      <h2>{t("experience.title")}</h2>
      <p className="experience-subtitle">{t("experience.subtitle")}</p>

      {/* Controles de Filtrado */}
      <div className="timeline-filters-container">
        <div className="timeline-filters glass-panel">
          <button
            className={`filter-btn ${filter === "all" ? "active" : ""}`}
            onClick={() => handleFilterChange("all")}
            aria-pressed={filter === "all"}
            type="button"
          >
            {t("experience.filter_all")}
          </button>
          <button
            className={`filter-btn ${filter === "work" ? "active" : ""}`}
            onClick={() => handleFilterChange("work")}
            aria-pressed={filter === "work"}
            type="button"
          >
            {t("experience.filter_work")}
          </button>
          <button
            className={`filter-btn ${filter === "education" ? "active" : ""}`}
            onClick={() => handleFilterChange("education")}
            aria-pressed={filter === "education"}
            type="button"
          >
            {t("experience.filter_education")}
          </button>
        </div>
      </div>

      {/* Contenedor del Timeline */}
      <div className="timeline-container">
        <div className="timeline-line"></div>

        {timelineData.map((item, index) => {
          const isFilteredOut = filter !== "all" && filter !== item.type;
          const visibleIndex =
            filter === "all"
              ? index
              : timelineData.slice(0, index).filter((entry) => entry.type === filter).length;
          const isLeft = visibleIndex % 2 === 0;

          return (
            <div
              key={item.id}
              aria-hidden={isFilteredOut}
              className={`timeline-item ${isLeft ? "left-item" : "right-item"} ${item.type} ${
                isFilteredOut ? "filtered-out" : ""
              } ${hoveredId === item.id ? "hovered" : ""}`}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Nodo de Timeline */}
              <div
                className={`timeline-badge ${hoveredId === item.id ? "pulse-active" : ""}`}
              >
                {item.type === "work" ? (
                  <BriefcaseIcon />
                ) : (
                  <GraduationCapIcon />
                )}
              </div>

              {/* Tarjeta del Timeline */}
              <div className="timeline-card-wrapper">
                <Card
                  title={item.title}
                  institution={item.institution}
                  subtitle={item.period}
                  description={item.description}
                  logo={item.logo}
                  logoBg={item.logoBg}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Experience;
