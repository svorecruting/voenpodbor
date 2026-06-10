"use client"

import { useSiteContent } from "@/lib/content-context"

export function PaymentsTableBlock() {
  const { content } = useSiteContent()
  const { columns, rows: ROWS } = content.paymentsTable

  return (
    <section
      className="payments-table-section"
      style={{
        maxWidth: 1200,
        margin: "0 auto",
        padding: "clamp(1.5rem, 3vw, 2.5rem) clamp(1rem, 4vw, 2rem) clamp(2.5rem, 5vw, 4rem)",
      }}
    >
      <div
        style={{
          border: "1px solid #e5e5e5",
          borderRadius: "0.75rem",
          overflow: "hidden",
        }}
      >
        {/* Header row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.8fr 1fr",
            backgroundColor: "#3d3d3d",
            padding: "clamp(0.75rem, 1.5vw, 1rem) clamp(1rem, 2vw, 1.5rem)",
            gap: "1rem",
          }}
        >
          {columns.map((col) => (
            <span
              key={col}
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "clamp(0.8rem, 1.1vw, 0.9375rem)",
                fontWeight: 500,
                color: "#ffffff",
                lineHeight: 1.4,
              }}
            >
              {col}
            </span>
          ))}
        </div>

        {/* Data rows */}
        {ROWS.map((row, i) => (
          <div
            key={row.region}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1.8fr 1fr",
              padding: "clamp(0.75rem, 1.5vw, 1.1rem) clamp(1rem, 2vw, 1.5rem)",
              gap: "1rem",
              backgroundColor: i % 2 === 0 ? "#ffffff" : "#fafafa",
              borderTop: "1px solid #e5e5e5",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "clamp(0.8125rem, 1.1vw, 0.9375rem)",
                color: "var(--color-foreground)",
                lineHeight: 1.5,
              }}
            >
              {row.region}
            </span>
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "clamp(0.8125rem, 1.1vw, 0.9375rem)",
                color: "var(--color-foreground)",
                lineHeight: 1.5,
                whiteSpace: "pre-line",
                textAlign: "center",
              }}
            >
              {row.oneTime}
            </span>
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "clamp(0.8125rem, 1.1vw, 0.9375rem)",
                color: "var(--color-foreground)",
                lineHeight: 1.5,
                textAlign: "center",
              }}
            >
              {row.perYear}
            </span>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 639px) {
          .payments-table-section {
            display: none !important;
          }
        }
      `}</style>
    </section>
  )
}
