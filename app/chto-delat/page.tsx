import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { HowToSignBlock } from "@/components/how-to-sign-block"
import { DocumentsBlock } from "@/components/documents-block"
import { MedicalExamBlock } from "@/components/medical-exam-block"
import { ContractSigningBlock } from "@/components/contract-signing-block"
import { WhereToGoBlock } from "@/components/where-to-go-block"
import { ContractFormBlock } from "@/components/contract-form-block"
import Link from "next/link"

export const metadata = {
  title: "Что делать — Контракт на СВО",
  description: "Пошаговая инструкция как подписать контракт. Требования и условия для службы по контракту.",
}

export default function ChtoDelatPage() {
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
            <span style={{ fontSize: "0.875rem", opacity: 0.7 }}>Что делать</span>
          </nav>
        </div>

        <HowToSignBlock />
        <DocumentsBlock />
        <MedicalExamBlock />
        <ContractSigningBlock />
        <WhereToGoBlock />
        <ContractFormBlock />
      </main>
      <SiteFooter />
    </>
  )
}
