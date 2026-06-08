"use client"

import Link from "next/link"
import { useSiteContent } from "@/lib/content-context"

export function WhereToGoBlock() {
  const { content } = useSiteContent()
  const { headingRed, headingRest, subtitle, cities: REGIONS } = content.whereToGo

  return (
    <section
      style={{
        backgroundColor: "#ffffff",
        borderTop: "1px solid #e5e7eb",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "clamp(2rem, 4vw, 3.5rem) clamp(1rem, 4vw, 2rem)",
        }}
      >
        {/* Heading */}
        <h2
          style={{
            fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
            fontWeight: 700,
            color: "var(--color-foreground)",
            marginBottom: "0.5rem",
            lineHeight: 1.2,
          }}
        >
          <span style={{ color: "#c0392b" }}>{headingRed}</span> {headingRest}
        </h2>
        <p
          style={{
            fontSize: "clamp(0.875rem, 1.5vw, 1rem)",
            color: "#6b7280",
            marginBottom: "clamp(1.5rem, 3vw, 2.5rem)",
          }}
        >
          {subtitle}
        </p>

        {/* City chips */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.625rem",
          }}
        >
          {REGIONS.map((region) => (
            <Link
              key={region.slug}
              href={`/region/${region.slug}`}
              className="city-chip"
            >
              {region.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
