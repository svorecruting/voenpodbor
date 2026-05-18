import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { TopHeaderBar } from "@/components/top-header-bar"
import { ContractFormBlock } from "@/components/contract-form-block"
import Link from "next/link"

export const metadata = {
  title: "Регионы — Контракт на СВО",
  description: "Выберите регион для прохождения службы по контракту. Пункты отбора по всей России.",
}

const REGIONS: { label: string; slug: string }[] = [
  { label: "Альметьевск",        slug: "almetevsk" },
  { label: "Архангельск",        slug: "arhangelsk" },
  { label: "Астрахань",          slug: "astrahan" },
  { label: "Балашиха",           slug: "balashiha" },
  { label: "Белгород",           slug: "belgorod" },
  { label: "Брянск",             slug: "bryansk" },
  { label: "Видное",             slug: "vidnoe" },
  { label: "Владимир",           slug: "vladimir" },
  { label: "Волгоград",          slug: "volgograd" },
  { label: "Волжский",           slug: "volzhskiy" },
  { label: "Вологда",            slug: "vologda" },
  { label: "Воронеж",            slug: "voronezh" },
  { label: "Екатеринбург",       slug: "ekaterinburg" },
  { label: "Зеленоград",         slug: "zelenograd" },
  { label: "Иваново",            slug: "ivanovo" },
  { label: "Ижевск",             slug: "izhevsk" },
  { label: "Йошкар-Ола",         slug: "yoshkar-ola" },
  { label: "Казань",             slug: "kazan" },
  { label: "Калининград",        slug: "kaliningrad" },
  { label: "Калуга",             slug: "kaluga" },
  { label: "Киров",              slug: "kirov" },
  { label: "Королев",            slug: "korolev" },
  { label: "Кострома",           slug: "kostroma" },
  { label: "Краснодар",          slug: "krasnodar" },
  { label: "Красногорск",        slug: "krasnogorsk" },
  { label: "Курск",              slug: "kursk" },
  { label: "Люберцы",            slug: "lubertsy" },
  { label: "Магнитогорск",       slug: "magnitogorsk" },
  { label: "Москва",             slug: "moskva" },
  { label: "Мурманск",           slug: "murmansk" },
  { label: "Мытищи",             slug: "mytishchi" },
  { label: "Набережные Челны",   slug: "naberezhnye-chelny" },
  { label: "Нальчик",            slug: "nalchik" },
  { label: "Нижнекамск",         slug: "nizhnekamsk" },
  { label: "Нижний Новгород",    slug: "nijniy-novgorod" },
  { label: "Нижний Тагил",       slug: "nizhniy-tagil" },
  { label: "Новгород",           slug: "novgorod" },
  { label: "Новороссийск",       slug: "novorossiysk" },
  { label: "Новосибирск",        slug: "novosibirsk" },
  { label: "Одинцово",           slug: "odintsovo" },
  { label: "Орел",               slug: "orel" },
  { label: "Оренбург",           slug: "orenburg" },
  { label: "Пенза",              slug: "penza" },
  { label: "Пермь",              slug: "perm" },
  { label: "Петрозаводск",       slug: "petrozavodsk" },
  { label: "Подольск",           slug: "podolsk" },
  { label: "Пушкино",            slug: "pushkino" },
  { label: "Раменское",          slug: "ramenskoe" },
  { label: "Ростов-на-Дону",     slug: "rostov-na-donu" },
  { label: "Рязань",             slug: "ryazan" },
  { label: "Самара",             slug: "samara" },
  { label: "Санкт-Петербург",    slug: "sankt-peterburg" },
  { label: "Саранск",            slug: "saransk" },
  { label: "Саратов",            slug: "saratov" },
  { label: "Севастополь",        slug: "sevastopol" },
  { label: "Серпухов",           slug: "serpuhov" },
  { label: "Смоленск",           slug: "smolensk" },
  { label: "Сочи",               slug: "sochi" },
  { label: "Ставрополь",         slug: "stavropol" },
  { label: "Старый Оскол",       slug: "staryy-oskol" },
  { label: "Сургут",             slug: "surgut" },
  { label: "Сыктывкар",          slug: "syktyvkar" },
  { label: "Таганрог",           slug: "taganrog" },
  { label: "Тамбов",             slug: "tambov" },
  { label: "Тверь",              slug: "tver" },
  { label: "Тольятти",           slug: "tolyatti" },
  { label: "Тула",               slug: "tula" },
  { label: "Тюмень",             slug: "tyumen" },
  { label: "Ульяновск",          slug: "ulyanovsk" },
  { label: "Уфа",                slug: "ufa" },
  { label: "Химки",              slug: "himki" },
  { label: "Чебоксары",          slug: "cheboksary" },
  { label: "Челябинск",          slug: "chelyabinsk" },
  { label: "Череповец",          slug: "cherepovets" },
  { label: "Чистополь",          slug: "chistopol" },
  { label: "Ярославль",          slug: "yaroslavl" },
]

export default function RegionsPage() {
  return (
    <>
      <TopHeaderBar />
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
              <span style={{ color: "#c0392b" }}>Регионы</span>{" "}
              <span style={{ color: "#1a1a1a" }}>присутствия</span>
            </h1>
            <p style={{ color: "#555", fontSize: "clamp(0.875rem, 2vw, 1rem)", marginBottom: "clamp(1.5rem, 3vw, 2.5rem)" }}>
              Выберите ваш город — мы поможем с оформлением контракта на месте
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                gap: "clamp(0.5rem, 1.5vw, 0.875rem)",
              }}
            >
              {REGIONS.map((region) => (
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
