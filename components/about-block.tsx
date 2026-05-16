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
        paddingTop: "clamp(2rem, 4vw, 4rem)",
        paddingBottom: "clamp(2rem, 4vw, 4rem)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Top: two columns */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "clamp(1.5rem, 4vw, 2.5rem)",
            alignItems: "start",
            marginBottom: "clamp(1.5rem, 3vw, 2.5rem)",
          }}
        >
          {/* Left content */}
          <div style={{ flex: "1 1 clamp(240px, 50%, 600px)", minWidth: 0 }}>
            <h2
              className="font-bold text-foreground leading-tight text-balance"
              style={{
                fontSize: "clamp(1.3rem, 3vw, 2.5rem)",
                marginBottom: "clamp(0.75rem, 1.5vw, 1.25rem)",
              }}
            >
              О нашей{" "}
              <span style={{ color: "#c0392b" }}>организации</span>
            </h2>

            <p className="text-gray-700 leading-relaxed" style={{ fontSize: "clamp(0.78rem, 1.1vw, 0.9375rem)", marginBottom: "clamp(0.75rem, 1.5vw, 1.25rem)" }}>
              {about.body1}
            </p>

            <ul style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "clamp(0.75rem, 1.5vw, 1.25rem)" }}>
              {[about.bullet1, about.bullet2, about.bullet3].map((b, i) => (
                <li key={i} className="flex items-start gap-2 text-gray-700 leading-relaxed" style={{ fontSize: "clamp(0.78rem, 1.1vw, 0.9375rem)" }}>
                  <span className="mt-1 shrink-0" style={{ color: "#c0392b", fontSize: "0.75rem" }}>◆</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <p className="text-gray-700 leading-relaxed" style={{ fontSize: "clamp(0.78rem, 1.1vw, 0.9375rem)" }}>
              {about.body2}
            </p>
          </div>

          {/* Right photo */}
          <div style={{ flex: "1 1 clamp(220px, 40%, 480px)", minWidth: 0 }}>
            <img
              src={about.photoSrc}
              alt="Военнослужащие на бронетехнике"
              style={{
                width: "100%",
                height: "auto",
                minHeight: "clamp(160px, 25vw, 360px)",
                objectFit: "cover",
                borderRadius: "1rem",
              }}
            />
          </div>
        </div>

        {/* Stats bar */}
        <div
          className="rounded-2xl"
          style={{
            backgroundColor: "#f0f2f5",
            padding: "clamp(1rem, 2vw, 1.5rem) clamp(0.75rem, 2vw, 2rem)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "clamp(0.5rem, 1.5vw, 0)",
            }}
          >
            {stats.map((stat, i) => (
              <div
                key={i}
                className="flex flex-col items-center justify-center text-center"
                style={{
                  flex: "1 1 clamp(100px, 20%, 200px)",
                  padding: "clamp(0.5rem, 1.5vw, 1rem)",
                  borderRight: i < stats.length - 1 ? "1px solid #d0d0d0" : "none",
                }}
              >
                <span className="font-bold" style={{ color: "#c0392b", fontSize: "clamp(1.25rem, 2.5vw, 2rem)", marginBottom: "0.25rem" }}>
                  {stat.value}
                </span>
                <span className="text-gray-500 leading-snug whitespace-pre-line" style={{ fontSize: "clamp(0.65rem, 0.9vw, 0.875rem)" }}>
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
