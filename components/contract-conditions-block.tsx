"use client"

import { useSiteContent } from "@/lib/content-context"

export function ContractConditionsBlock() {
  const { content } = useSiteContent()
  const { headingHighlight, headingRest, cards: CONDITIONS } = content.contractConditions

  return (
    <section style={{ backgroundColor: "#ffffff" }}>
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "clamp(2.5rem, 5vw, 4rem) clamp(1rem, 4vw, 2rem)",
        }}
      >
        {/* Title */}
        <h2
          className="capture-heading"
          style={{
            fontSize: "clamp(1.6rem, 3.5vw, 2.6rem)", fontFamily: "'Capture it', sans-serif", fontWeight: 400,
            lineHeight: 1.2,
            marginBottom: "clamp(2rem, 4vw, 3.5rem)",
            maxWidth: 800,
          }}
        >
          <span style={{ color: "#4d675a" }}>{headingHighlight}</span>{" "}
          {headingRest}
        </h2>

        {/* Grid 4×2 desktop, 1 col mobile */}
        <div
          className="conditions-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "0",
            borderTop: "1px solid #e5e7eb",
          }}
        >
          {CONDITIONS.map((item, i) => (
            <div
              key={item.num}
              className="conditions-cell"
              style={{
                position: "relative",
                padding: "clamp(1.25rem, 2.5vw, 2rem) clamp(1rem, 2vw, 1.5rem) clamp(1.5rem, 3vw, 2.5rem)",
                borderBottom: "1px solid #e5e7eb",
                borderRight: (i + 1) % 4 === 0 ? "none" : "1px solid #e5e7eb",
                overflow: "hidden",
                minHeight: 160,
              }}
            >
              {/* Large background number */}
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  bottom: "-0.5rem",
                  right: "0.5rem",
                  fontSize: "clamp(5rem, 9vw, 8rem)",
                  fontWeight: 900,
                  color: "#e5e7eb",
                  lineHeight: 1,
                  userSelect: "none",
                  zIndex: 0,
                }}
              >
                {item.num}
              </span>

              {/* Content */}
              <div style={{ position: "relative", zIndex: 1 }}>
                <p
                  style={{
                    fontWeight: 700,
                    fontSize: "clamp(0.875rem, 1.2vw, 1rem)",
                    marginBottom: "0.5rem",
                    color: "var(--color-foreground)",
                  }}
                >
                  {item.title}
                </p>
                <p
                  style={{
                    fontSize: "clamp(0.8rem, 1.1vw, 0.9375rem)",
                    color: "#4b5563",
                    lineHeight: 1.5,
                  }}
                >
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 639px) {
          .conditions-grid {
            grid-template-columns: 1fr !important;
          }
          .conditions-cell {
            border-right: none !important;
          }
        }
        @media (min-width: 640px) and (max-width: 899px) {
          .conditions-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .conditions-cell:nth-child(2n) {
            border-right: none !important;
          }
        }
      `}</style>
    </section>
  )
}
