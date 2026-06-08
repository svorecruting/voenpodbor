"use client"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ContractFormBlock } from "@/components/contract-form-block"
import { RegionsPageBody } from "@/components/regions-page-body"
import Link from "next/link"

export function RegionsPageContent() {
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

        <RegionsPageBody />

        <ContractFormBlock />
      </main>
      <SiteFooter />
    </>
  )
}
