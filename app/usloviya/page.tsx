import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ContractConditionsBlock } from "@/components/contract-conditions-block"
import { FederalBenefitsBlock } from "@/components/federal-benefits-block"
import { VeteranBenefitsBlock } from "@/components/veteran-benefits-block"
import { AdditionalBenefitsBlock } from "@/components/additional-benefits-block"
import { HowToSignBlock } from "@/components/how-to-sign-block"
import { ContractFormBlock } from "@/components/contract-form-block"
import Link from "next/link"

export const metadata = {
  title: "Условия — Контракт на СВО",
  description: "Условия предоставляемые добровольцам при заключении контракта на СВО.",
}

export default function UsloviyaPage() {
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
            <span style={{ fontSize: "0.875rem", opacity: 0.7 }}>Условия</span>
          </nav>
        </div>

        <ContractConditionsBlock />
        <FederalBenefitsBlock />
        <VeteranBenefitsBlock />
        <AdditionalBenefitsBlock />
        <HowToSignBlock hideTitle />
        <ContractFormBlock />
      </main>
      <SiteFooter />
    </>
  )
}
