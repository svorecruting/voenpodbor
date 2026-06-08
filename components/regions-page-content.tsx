"use client"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ContractFormBlock } from "@/components/contract-form-block"
import { useSiteContent } from "@/lib/content-context"
import Link from "next/link"

export function RegionsPageContent() {
  const { content } = useSiteContent()
  const { heading, headingAccent, subtitle, regions } = content.regionsPage

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-background">
        {/* Breadcrumbs */}
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            padding: "clamp(1rem, 2vw, 1.5rem) clamp(1rem, 4vw, 4rem) 0",
          }}
        >
          <nav aria-label="Хлебные крошки" style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
            <Link href="/" style={{ color: "var(--color-foreground)", textDecoration: "none", fontSize: "0.875rem", opacity: 0.7 }}>
              Главная
            </Link>
            <span style={{ opacity: 0.5, fontSize: "0.875rem" }}>/</span>
            <span style={{ fontSize: "0.875rem", opacity: 0.7 }}>Регионы</span>
          </nav>
        </div>

        {/* Main block */}
        <section style={{ backgroundColor: "#ffffff" }}>
          <div
            style={{
              maxWidth: 1280,
              margin: "0 auto",
              padding: "clamp(2rem, 4vw, 3.5rem) clamp(1rem, 4vw, 4rem)",
            }}
          >
            <h1
              className="font-bold text-balance"
              style={{ fontSize: "clamp(1.4rem, 4vw, 2.25rem)", marginBottom: "0.5rem" }}
            >
              <span style={{ color: "#c0392b" }}>{heading}</span>{" "}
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
                      backgroundColor: "#c0392b",
                      flexShrink: 0,
                    }}
                  />
                  {region.label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <ContractFormBlock />
      </main>
      <SiteFooter />
    </>
  )
}
