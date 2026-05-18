import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { AboutBlock } from "@/components/about-block"
import { AboutServicesBlock } from "@/components/about-services-block"
import { AboutOfferBlock } from "@/components/about-offer-block"
import { ContractFormBlock } from "@/components/contract-form-block"
import { AboutOrganizationBlock } from "@/components/about-organization-block"
import Link from "next/link"

export const metadata = {
  title: "О компании — Контракт на СВО",
  description: "Мы помогаем гражданам поступать на контрактную службу, обеспечиваем максимальные выплаты, даём возможность выбрать подразделение и специальность.",
}

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-background">
        {/* Breadcrumbs */}
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "clamp(1rem, 2vw, 1.5rem) clamp(1rem, 4vw, 2rem) 0",
          }}
        >
          <nav aria-label="Хлебные крошки" style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
            <Link
              href="/"
              style={{
                color: "var(--color-foreground)",
                textDecoration: "none",
                fontSize: "0.875rem",
                opacity: 0.7,
              }}
            >
              Главная
            </Link>
            <span style={{ opacity: 0.5, fontSize: "0.875rem" }}>/</span>
            <span style={{ fontSize: "0.875rem", opacity: 0.7 }}>О компании</span>
          </nav>
        </div>

        <AboutBlock />
        <AboutServicesBlock />
        <AboutOfferBlock />
        <AboutOrganizationBlock />
        <ContractFormBlock />
      </main>
      <SiteFooter />
    </>
  )
}
