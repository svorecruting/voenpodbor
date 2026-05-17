import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { SiteContentProvider } from "@/lib/content-context"

const VACANCIES = [
  "Артиллерия",
  "Оператор БПЛА",
  "Мотострелковые войска",
  "ВДВ",
  "Морская пехота",
  "РЭБ",
  "Водитель категории C/D/E",
  "Снайпер",
  "Разведчик",
  "Связист",
  "Сапёр",
  "Водитель",
  "Гранатометчик",
  "Пулеметчик",
  "Медик",
  "Повар",
  "Механик-водитель",
  "Африканский Корпус МО РФ",
  "Начальник радиостанции",
  "Наводчики",
  "Штурмовики",
  "Телефонист",
]

export const metadata = {
  title: "Вакансии и работа на СВО",
  description: "Все доступные вакансии для службы по контракту на СВО.",
}

export default function VakansiiPage() {
  return (
    <SiteContentProvider>
      <SiteHeader />

      <main style={{ background: "#fff", minHeight: "calc(100vh - 120px)" }}>
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            padding: "clamp(1.5rem, 4vw, 3rem) clamp(1rem, 4vw, 2.5rem)",
          }}
        >
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              marginBottom: "clamp(1.5rem, 3vw, 2.5rem)",
              fontSize: "clamp(0.75rem, 1.1vw, 0.875rem)",
              color: "#888",
            }}
          >
            <a
              href="/"
              style={{
                color: "#888",
                textDecoration: "none",
                transition: "color 0.15s",
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#c0392b")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#888")}
            >
              Главная
            </a>
            <span>/</span>
            <span style={{ color: "#333" }}>Вакансии</span>
          </nav>

          {/* Heading */}
          <h1
            style={{
              fontFamily: "var(--font-manrope), Manrope, sans-serif",
              fontWeight: 700,
              fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
              color: "#1a1a1a",
              lineHeight: 1.15,
              marginBottom: "clamp(1.5rem, 3vw, 2.5rem)",
            }}
          >
            Вакансии и работа на СВО
          </h1>

          {/* Tags */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "clamp(0.5rem, 1vw, 0.75rem)",
            }}
          >
            {VACANCIES.map((name) => (
              <a
                key={name}
                href={`#vacancy-${name.toLowerCase().replace(/\s+/g, "-")}`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  border: "1.5px solid #c0392b",
                  borderRadius: "clamp(0.5rem, 1vw, 0.75rem)",
                  padding: "clamp(0.5rem, 1vw, 0.625rem) clamp(0.875rem, 1.5vw, 1.25rem)",
                  fontSize: "clamp(0.8rem, 1.1vw, 0.9375rem)",
                  fontFamily: "var(--font-inter), Inter, sans-serif",
                  color: "#1a1a1a",
                  textDecoration: "none",
                  background: "#fff",
                  transition: "background 0.15s, color 0.15s",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement
                  el.style.background = "#c0392b"
                  el.style.color = "#fff"
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement
                  el.style.background = "#fff"
                  el.style.color = "#1a1a1a"
                }}
              >
                {name}
              </a>
            ))}
          </div>
        </div>
      </main>

      <SiteFooter />
    </SiteContentProvider>
  )
}
