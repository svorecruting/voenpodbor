"use client"

import { useSiteContent } from "@/lib/content-context"

const stats = [
  { value: "2022",  label: "начала работы\nорганизации" },
  { value: "11",    label: "городов, с которыми\nмы сотрудничаем" },
  { value: "1000+", label: "доверились нам\nв подборе" },
  { value: "15+",   label: "войск, которые мы\nотправляем" },
  { value: "99 %",  label: "Кандидатов\nрекомендуют нас" },
]

export function AboutBlock() {
  const { content } = useSiteContent()
  const about = content.about

  return (
    <section
      className="bg-white"
      style={{
        paddingLeft: "clamp(0.75rem, 3vw, 4rem)",
        paddingRight: "clamp(0.75rem, 3vw, 4rem)",
        paddingTop: "clamp(1.5rem, 4vw, 4rem)",
        paddingBottom: "clamp(1.5rem, 4vw, 4rem)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Top: stacks on mobile, two columns from 580px */}
        <div
          className="about-top"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "clamp(1.25rem, 4vw, 2.5rem)",
            marginBottom: "clamp(1.25rem, 3vw, 2.5rem)",
          }}
        >
          {/* Left: text */}
          <div style={{ minWidth: 0 }}>
            <h2
              className="font-bold text-foreground leading-tight text-balance"
              style={{
                fontSize: "clamp(1.2rem, 4vw, 2.5rem)",
                marginBottom: "clamp(0.75rem, 2vw, 1.25rem)",
              }}
            >
              О нашей{" "}
              <span style={{ color: "#c0392b" }}>организации</span>
            </h2>

            <p className="text-gray-700 leading-relaxed" style={{ fontSize: "clamp(0.8rem, 2.2vw, 0.9375rem)", marginBottom: "clamp(0.75rem, 2vw, 1.25rem)" }}>
              {about.body1}
            </p>

            <ul style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "clamp(0.75rem, 2vw, 1.25rem)" }}>
              {[about.bullet1, about.bullet2, about.bullet3].map((b, i) => (
                <li key={i} className="flex items-start gap-2 text-gray-700 leading-relaxed" style={{ fontSize: "clamp(0.8rem, 2.2vw, 0.9375rem)" }}>
                  <span className="mt-1 shrink-0" style={{ color: "#c0392b", fontSize: "0.75rem" }}>◆</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <p className="text-gray-700 leading-relaxed" style={{ fontSize: "clamp(0.8rem, 2.2vw, 0.9375rem)" }}>
              {about.body2}
            </p>
          </div>

          {/* Right: photo */}
          <div style={{ minWidth: 0 }}>
            <img
              src={about.photoSrc}
              alt="Военнослужащие на бронетехнике"
              style={{
                width: "100%",
                height: "auto",
                minHeight: "clamp(160px, 40vw, 360px)",
                objectFit: "cover",
                borderRadius: "1rem",
              }}
            />
          </div>
        </div>

        {/* Stats bar — 2+3 layout on mobile, single row on wide */}
        <div
          className="rounded-2xl"
          style={{
            backgroundColor: "#f0f2f5",
            padding: "clamp(1rem, 2.5vw, 1.5rem) clamp(0.75rem, 2vw, 2rem)",
          }}
        >
          <div
            className="stats-bar"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "clamp(0.75rem, 2vw, 0)",
            }}
          >
            {stats.map((stat, i) => (
              <div
                key={i}
                className={`flex flex-col items-center justify-center text-center stat-item stat-${i}`}
                style={{
                  padding: "clamp(0.5rem, 2vw, 1rem)",
                }}
              >
                <span className="font-bold" style={{ color: "#c0392b", fontSize: "clamp(1.2rem, 5vw, 2rem)", marginBottom: "0.2rem" }}>
                  {stat.value}
                </span>
                <span className="text-gray-500 leading-snug whitespace-pre-line" style={{ fontSize: "clamp(0.68rem, 2vw, 0.875rem)" }}>
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 580px) {
          .about-top { flex-direction: row !important; align-items: start; }
          .about-top > div:first-child { flex: 1 1 55%; }
          .about-top > div:last-child  { flex: 1 1 40%; }
        }
        @media (min-width: 640px) {
          .stats-bar { grid-template-columns: repeat(5, 1fr) !important; }
          .stat-item { border-right: 1px solid #d0d0d0; }
          .stat-4 { border-right: none !important; }
        }
        /* Last item in 2-col: span full width if 5 items (odd) */
        @media (max-width: 639px) {
          .stat-4 { grid-column: span 2; }
        }
      `}</style>
    </section>
  )
}
