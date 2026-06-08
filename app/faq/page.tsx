import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FaqBlock } from "@/components/faq-block"
import Link from "next/link"

export const metadata = {
  title: "Часто задаваемые вопросы — Контракт на СВО",
  description: "Ответы на часто задаваемые вопросы о службе по контракту: выплаты, условия, документы, льготы.",
}

export default function FaqPage() {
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
            <span style={{ fontSize: "0.875rem", opacity: 0.7 }}>Часто задаваемые вопросы</span>
          </nav>
        </div>

        <FaqBlock />
      </main>
      <SiteFooter />
    </>
  )
}
