"use client"

import { useSiteContent } from "@/lib/content-context"

export function AdditionalBenefitsBlock() {
  const { content } = useSiteContent()
  const { title, items: ITEMS } = content.additionalBenefits

  return (
    <section
      style={{
        backgroundColor: "#f5f5f5",
        padding: "clamp(2rem, 4vw, 3.5rem) 0",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 clamp(1rem, 4vw, 2rem)",
        }}
      >
        <p
          style={{
            fontWeight: 700,
            fontSize: "clamp(0.95rem, 1.5vw, 1.0625rem)",
            marginBottom: "1.25rem",
            color: "var(--color-foreground)",
          }}
        >
          {title}
        </p>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.55rem" }}>
          {ITEMS.map((item, i) => (
            <li
              key={i}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "0.6rem",
                fontSize: "clamp(0.8rem, 1.2vw, 0.9375rem)",
                lineHeight: 1.55,
                color: "var(--color-foreground)",
              }}
            >
              <span style={{ flexShrink: 0, marginTop: "0.25rem" }}>•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
