"use client"

import { useState } from "react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { SiteContentProvider } from "@/lib/content-context"

const REGIONS: { label: string; slug: string }[] = [
  { label: "Москва",              slug: "moskva" },
  { label: "Нижний Новгород",     slug: "nijniy-novgorod" },
  { label: "Краснодар",           slug: "krasnodar" },
  { label: "Казань",              slug: "kazan" },
  { label: "Курск",               slug: "kursk" },
  { label: "Белгород",            slug: "belgorod" },
  { label: "Екатеринбург",        slug: "ekaterinburg" },
  { label: "Тюмень",              slug: "tyumen" },
  { label: "Балашиха",            slug: "balashiha" },
  { label: "Санкт-Петербург",     slug: "sankt-peterburg" },
  { label: "Самара",              slug: "samara" },
  { label: "Уфа",                 slug: "ufa" },
  { label: "Волгоград",           slug: "volgograd" },
  { label: "Воронеж",             slug: "voronezh" },
  { label: "Оренбург",            slug: "orenburg" },
  { label: "Челябинск",           slug: "chelyabinsk" },
  { label: "Новосибирск",         slug: "novosibirsk" },
  { label: "Рязань",              slug: "ryazan" },
  { label: "Брянск",              slug: "bryansk" },
  { label: "Альметьевск",         slug: "almetevsk" },
  { label: "Архангельск",         slug: "arhangelsk" },
  { label: "Астрахань",           slug: "astrahan" },
  { label: "Видное",              slug: "vidnoe" },
  { label: "Владимир",            slug: "vladimir" },
  { label: "Волжский",            slug: "volzhskiy" },
  { label: "Вологда",             slug: "vologda" },
  { label: "Зеленоград",          slug: "zelenograd" },
  { label: "Иваново",             slug: "ivanovo" },
  { label: "Ижевск",              slug: "izhevsk" },
  { label: "Йошкар-Ола",          slug: "yoshkar-ola" },
  { label: "Калининград",         slug: "kaliningrad" },
  { label: "Калуга",              slug: "kaluga" },
  { label: "Киров",               slug: "kirov" },
  { label: "Королев",             slug: "korolev" },
  { label: "Кострома",            slug: "kostroma" },
  { label: "Красногорск",         slug: "krasnogorsk" },
  { label: "Люберцы",             slug: "lubertsy" },
  { label: "Магнитогорск",        slug: "magnitogorsk" },
  { label: "Мурманск",            slug: "murmansk" },
  { label: "Мытищи",              slug: "mytishchi" },
  { label: "Набережные Челны",    slug: "naberezhnye-chelny" },
  { label: "Нальчик",             slug: "nalchik" },
  { label: "Нижнекамск",          slug: "nizhnekamsk" },
  { label: "Нижний Тагил",        slug: "nizhniy-tagil" },
  { label: "Новгород",            slug: "novgorod" },
  { label: "Новороссийск",        slug: "novorossiysk" },
  { label: "Одинцово",            slug: "odintsovo" },
  { label: "Орел",                slug: "orel" },
  { label: "Пенза",               slug: "penza" },
  { label: "Череповец",           slug: "cherepovets" },
  { label: "Сочи",                slug: "sochi" },
  { label: "Серпухов",            slug: "serpuhov" },
  { label: "Тамбов",              slug: "tambov" },
  { label: "Чистополь",           slug: "chistopol" },
  { label: "Химки",               slug: "himki" },
  { label: "Саранск",             slug: "saransk" },
  { label: "Ульяновск",           slug: "ulyanovsk" },
  { label: "Ставрополь",          slug: "stavropol" },
  { label: "Смоленск",            slug: "smolensk" },
  { label: "Старый Оскол",        slug: "staryy-oskol" },
  { label: "Таганрог",            slug: "taganrog" },
  { label: "Подольск",            slug: "podolsk" },
  { label: "Пушкино",             slug: "pushkino" },
  { label: "Тверь",               slug: "tver" },
  { label: "Севастополь",         slug: "sevastopol" },
  { label: "Раменское",           slug: "ramenskoe" },
  { label: "Тольятти",            slug: "tolyatti" },
  { label: "Саратов",             slug: "saratov" },
  { label: "Ярославль",           slug: "yaroslavl" },
  { label: "Тула",                slug: "tula" },
  { label: "Сургут",              slug: "surgut" },
  { label: "Пермь",               slug: "perm" },
  { label: "Чебоксары",           slug: "cheboksary" },
  { label: "Ростов-на-Дону",      slug: "rostov-na-donu" },
  { label: "Сыктывкар",           slug: "syktyvkar" },
  { label: "Петрозаводск",        slug: "petrozavodsk" },
]

export default function RegionPage() {
  const [hovered, setHovered] = useState<string | null>(null)

  return (
    <SiteContentProvider>
      <SiteHeader />
      <main style={{ background: "#fff", minHeight: "100vh" }}>
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            padding: "clamp(1.5rem, 3vw, 2.5rem) clamp(1rem, 4vw, 2.5rem) 0",
          }}
        >
          {/* Breadcrumbs */}
          <nav
            aria-label="Хлебные крошки"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              marginBottom: "clamp(1rem, 2vw, 1.5rem)",
              fontFamily: "var(--font-inter), Inter, sans-serif",
              fontSize: "clamp(0.75rem, 1.2vw, 0.875rem)",
              color: "#888",
            }}
          >
            <a
              href="/"
              style={{ color: "#888", textDecoration: "none" }}
              className="hover:text-[#c0392b] transition-colors"
            >
              Главная
            </a>
            <span>/</span>
            <span style={{ color: "#1a1a1a" }}>Регионы отправки</span>
          </nav>

          {/* Heading */}
          <h1
            style={{
              fontFamily: "var(--font-manrope), Manrope, sans-serif",
              fontSize: "clamp(1.5rem, 3.5vw, 2.25rem)",
              fontWeight: 700,
              color: "#1a1a1a",
              lineHeight: 1.2,
              marginBottom: "clamp(1.25rem, 2.5vw, 2rem)",
            }}
          >
            Регионы отправки по контрактной службе
          </h1>

          {/* Region chips */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "clamp(0.5rem, 1vw, 0.75rem)",
              paddingBottom: "clamp(2rem, 4vw, 3rem)",
            }}
          >
            {REGIONS.map(({ label, slug }) => (
              <a
                key={slug}
                href={`/region/${slug}`}
                onMouseEnter={() => setHovered(slug)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  padding: "0.5rem 1rem",
                  borderRadius: "0.5rem",
                  border: "1.5px solid #c0392b",
                  background: hovered === slug ? "#c0392b" : "#fff",
                  color: hovered === slug ? "#fff" : "#1a1a1a",
                  fontFamily: "var(--font-inter), Inter, sans-serif",
                  fontSize: "clamp(0.8rem, 1.2vw, 0.9375rem)",
                  fontWeight: 400,
                  lineHeight: 1.4,
                  textDecoration: "none",
                  transition: "background 0.15s, color 0.15s",
                  whiteSpace: "nowrap",
                  cursor: "pointer",
                }}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </SiteContentProvider>
  )
}
