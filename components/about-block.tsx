"use client"

import { useSiteContent } from "@/lib/content-context"

export function AboutBlock() {
  const { content } = useSiteContent()
  const { heading, description, stats } = content.aboutPage

  return (
    <section style={{ backgroundColor: "#ffffff" }}>
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "clamp(2rem, 4vw, 3.5rem) clamp(1rem, 4vw, 2rem) clamp(3rem, 6vw, 5rem)",
        }}
      >
      {/* Heading */}
      <h1
        className="capture-heading"
        style={{
          fontFamily: "'Capture it', sans-serif",
          fontSize: "clamp(1.9rem, 4vw, 2.8rem)",
          fontWeight: 400,
          color: "var(--color-foreground)",
          marginBottom: "clamp(1.25rem, 2.5vw, 2rem)",
          lineHeight: 1.2,
        }}
      >
        {heading}
      </h1>

      {/* Description */}
      <p
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "clamp(0.9375rem, 1.4vw, 1.0625rem)",
          lineHeight: 1.6,
          color: "var(--color-foreground)",
          maxWidth: 900,
          marginBottom: "clamp(2.5rem, 5vw, 4rem)",
        }}
      >
        {description}
      </p>

      {/* Stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "clamp(1rem, 3vw, 2rem)",
        }}
        className="about-stats"
      >
        {stats.map((stat, idx) => (
          <div key={idx}>
            <div
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                fontWeight: 700,
                color: "#4d675a",
                marginBottom: "0.75rem",
                lineHeight: 1,
              }}
            >
              {stat.value}
            </div>
            <div
              style={{
                height: 1,
                backgroundColor: "var(--color-foreground)",
                opacity: 0.15,
                marginBottom: "0.75rem",
              }}
            />
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "clamp(0.8125rem, 1.1vw, 0.9375rem)",
                lineHeight: 1.5,
                color: "var(--color-foreground)",
                opacity: 0.7,
                margin: 0,
              }}
            >
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 600px) {
          .about-stats { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
      </div>
    </section>
  )
}
