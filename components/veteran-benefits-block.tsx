"use client"

import { useSiteContent } from "@/lib/content-context"

export function VeteranBenefitsBlock() {
  const { content } = useSiteContent()
  const { headingBefore, headingHighlight, headingAfter, items } = content.veteranBenefits

  return (
    <section style={{ backgroundColor: "#ffffff" }}>
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "clamp(2.5rem, 5vw, 4rem) clamp(1rem, 4vw, 2rem)",
          borderTop: "1px solid #e5e7eb",
        }}
      >
        {/* Title */}
        <h2
          className="capture-heading"
          style={{
            fontSize: "clamp(1.6rem, 3.5vw, 2.6rem)",
            fontFamily: "'Capture it', sans-serif",
            fontWeight: 400,
            lineHeight: 1.2,
            marginBottom: "clamp(2rem, 4vw, 3rem)",
            color: "var(--color-foreground)",
          }}
        >
          {headingBefore} <span style={{ color: "#4d675a" }}>{headingHighlight}</span> {headingAfter}
        </h2>

        {/* Grid 2×3 */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "clamp(1.5rem, 3vw, 2.5rem)",
            alignItems: "start",
          }}
        >
          {items.map((item, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                gap: "1rem",
                alignItems: "flex-start",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)",
                  fontWeight: 300,
                  color: "var(--color-foreground)",
                  lineHeight: 1.3,
                  flexShrink: 0,
                  marginTop: "0.1em",
                }}
              >
                ✓
              </span>
              <p
                style={{
                  fontSize: "clamp(0.9rem, 1.4vw, 1.0625rem)",
                  lineHeight: 1.55,
                  color: "var(--color-foreground)",
                  margin: 0,
                  whiteSpace: "pre-line",
                }}
              >
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
