"use client"

import { useSiteContent } from "@/lib/content-context"

/**
 * The main vacancy listing body (heading + tag links + detailed descriptions).
 * Reused by the public /vakansii page and the /admin/vakansii editor route.
 * Does NOT render the header, regions block, or footer.
 */
export function VacanciesPageBody() {
  const { content } = useSiteContent()
  const { heading, tags: VACANCIES, details: VACANCY_DETAILS } = content.vacanciesPage

  return (
    <main style={{ background: "#fff", minHeight: "calc(100vh - 120px)" }}>
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "clamp(1.5rem, 4vw, 3rem) clamp(1rem, 4vw, 2.5rem)",
        }}
      >
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            marginBottom: "clamp(1.5rem, 3vw, 2.5rem)",
            fontSize: "clamp(0.75rem, 1.1vw, 0.875rem)",
            color: "#888",
          }}
        >
          <a
            href="/"
            style={{ color: "#888", textDecoration: "none", transition: "color 0.15s" }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#4d675a")}
            onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#888")}
          >
            Главная
          </a>
          <span>/</span>
          <span style={{ color: "#333" }}>Вакансии</span>
        </nav>

        {/* Heading */}
        <h1
          className="capture-heading"
          style={{
            fontFamily: "'Capture it', sans-serif",
            fontWeight: 400,
            fontSize: "clamp(1.9rem, 4.5vw, 3rem)",
            color: "#1a1a1a",
            lineHeight: 1.15,
            marginBottom: "clamp(1.5rem, 3vw, 2.5rem)",
          }}
        >
          {heading}
        </h1>

        {/* Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "clamp(0.5rem, 1vw, 0.75rem)" }}>
          {VACANCIES.map(({ label, id }) => (
            <a
              key={id}
              href={`#${id}`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                border: "1.5px solid #4d675a",
                borderRadius: "clamp(0.5rem, 1vw, 0.75rem)",
                padding: "clamp(0.5rem, 1vw, 0.625rem) clamp(0.875rem, 1.5vw, 1.25rem)",
                fontSize: "clamp(0.8rem, 1.1vw, 0.9375rem)",
                fontFamily: "var(--font-inter), Inter, sans-serif",
                color: "#1a1a1a",
                textDecoration: "none",
                background: "#fff",
                transition: "background 0.15s, color 0.15s",
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.background = "#4d675a"
                el.style.color = "#fff"
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.background = "#fff"
                el.style.color = "#1a1a1a"
              }}
            >
              {label}
            </a>
          ))}
        </div>

        {/* Vacancy details */}
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            padding: "clamp(2rem, 4vw, 4rem) clamp(1rem, 4vw, 2.5rem)",
            display: "flex",
            flexDirection: "column",
            gap: "clamp(2rem, 4vw, 3rem)",
          }}
        >
          {VACANCY_DETAILS.map((v) => (
            <article key={v.id} id={v.id}>
              {/* Title */}
              <p
                style={{
                  fontFamily: "var(--font-manrope), Manrope, sans-serif",
                  fontSize: "clamp(0.9rem, 1.3vw, 1.0625rem)",
                  fontWeight: 700,
                  color: "#1a1a1a",
                  lineHeight: 1.5,
                  marginBottom: "0.75rem",
                }}
              >
                <span style={{ textDecoration: "underline" }}>
                  {v.title}{v.subtitle ? ` (${v.subtitle})` : ""}
                </span>
                {" "}&mdash;{" "}
                <span style={{ fontWeight: 400 }}>{v.intro}</span>
              </p>

              {/* Requirements */}
              <p
                style={{
                  fontFamily: "var(--font-manrope), Manrope, sans-serif",
                  fontSize: "clamp(0.875rem, 1.2vw, 1rem)",
                  fontWeight: 700,
                  color: "#1a1a1a",
                  marginBottom: "0.5rem",
                }}
              >
                Что требуется:
              </p>
              <ul
                style={{
                  listStyle: "disc",
                  paddingLeft: "1.5rem",
                  marginBottom: "0.75rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.25rem",
                }}
              >
                {v.requirements.map((req, i) => (
                  <li
                    key={i}
                    style={{
                      fontFamily: "var(--font-inter), Inter, sans-serif",
                      fontSize: "clamp(0.875rem, 1.2vw, 1rem)",
                      color: "#1a1a1a",
                      lineHeight: 1.6,
                    }}
                  >
                    {req}
                  </li>
                ))}
              </ul>

              {/* Closing */}
              <p
                style={{
                  fontFamily: "var(--font-inter), Inter, sans-serif",
                  fontSize: "clamp(0.875rem, 1.2vw, 1rem)",
                  color: "#1a1a1a",
                  lineHeight: 1.6,
                }}
              >
                {v.closing}
                <strong>{v.closingBold}</strong>
              </p>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}
