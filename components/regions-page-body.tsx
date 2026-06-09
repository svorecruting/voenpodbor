"use client"

import { useSiteContent } from "@/lib/content-context"
import Link from "next/link"

/**
 * The regions grid body (heading + subtitle + region links).
 * Reused by the public /regions page and the /admin/regions editor route.
 * Does NOT render the header, contract form, or footer.
 */
export function RegionsPageBody() {
  const { content } = useSiteContent()
  const { heading, headingAccent, subtitle, regions } = content.regionsPage

  return (
    <section style={{ backgroundColor: "#ffffff" }}>
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "clamp(2rem, 4vw, 3.5rem) clamp(1rem, 4vw, 4rem)",
        }}
      >
        <h1
          className="capture-heading text-balance"
          style={{ fontSize: "clamp(1.6rem, 4.5vw, 2.6rem)", marginBottom: "0.5rem", fontFamily: "'Capture it', sans-serif", fontWeight: 400 }}
        >
          <span style={{ color: "#4d675a" }}>{heading}</span>{" "}
          <span style={{ color: "#1a1a1a" }}>{headingAccent}</span>
        </h1>
        <p style={{ color: "#555", fontSize: "clamp(0.875rem, 2vw, 1rem)", marginBottom: "clamp(1.5rem, 3vw, 2.5rem)" }}>
          {subtitle}
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: "clamp(0.5rem, 1.5vw, 0.875rem)",
          }}
        >
          {regions.map((region) => (
            <Link
              key={region.slug}
              href={`/region/${region.slug}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "clamp(0.75rem, 2vw, 1rem) clamp(0.875rem, 2vw, 1.25rem)",
                backgroundColor: "#f9fafb",
                border: "1.5px solid #e5e7eb",
                borderRadius: "0.75rem",
                textDecoration: "none",
                color: "#1a1a1a",
                fontSize: "clamp(0.85rem, 1.5vw, 0.9375rem)",
                fontWeight: 500,
                transition: "background-color 0.18s, border-color 0.18s, color 0.18s",
              }}
              className="region-card-link"
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  backgroundColor: "#4d675a",
                  flexShrink: 0,
                }}
              />
              {region.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
