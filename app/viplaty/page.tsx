import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PaymentsBlock } from "@/components/payments-block"
import { PaymentsTableBlock } from "@/components/payments-table-block"
import { PaymentsTabsBlock } from "@/components/payments-tabs-block"
import { EquipmentBlock } from "@/components/equipment-block"
import { EquipmentListBlock } from "@/components/equipment-list-block"
import { ContractFormBlock } from "@/components/contract-form-block"
import Link from "next/link"

export const metadata = {
  title: "Денежные выплаты контрактникам — Контракт на СВО",
  description: "Актуальные данные о денежных выплатах военнослужащим по контракту в зоне СВО.",
}

export default function ViplatyPage() {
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
            <span style={{ fontSize: "0.875rem", opacity: 0.7 }}>Выплаты</span>
          </nav>
        </div>

        <PaymentsBlock />
        <PaymentsTableBlock />
        <PaymentsTabsBlock />
        <EquipmentBlock />
        <EquipmentListBlock />
        <ContractFormBlock />
      </main>
      <SiteFooter />
    </>
  )
}
