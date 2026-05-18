"use client"

import Link from "next/link"

const REGIONS: { label: string; slug: string }[] = [
  { label: "Москва",              slug: "moskva" },
  { label: "Санкт-Петербург",    slug: "sankt-peterburg" },
  { label: "Нижний Новгород",    slug: "nijniy-novgorod" },
  { label: "Краснодар",          slug: "krasnodar" },
  { label: "Казань",             slug: "kazan" },
  { label: "Курск",              slug: "kursk" },
  { label: "Белгород",           slug: "belgorod" },
  { label: "Екатеринбург",       slug: "ekaterinburg" },
  { label: "Тюмень",             slug: "tyumen" },
  { label: "Балашиха",           slug: "balashiha" },
  { label: "Самара",             slug: "samara" },
  { label: "Уфа",                slug: "ufa" },
  { label: "Волгоград",          slug: "volgograd" },
  { label: "Воронеж",            slug: "voronezh" },
  { label: "Оренбург",           slug: "orenburg" },
  { label: "Челябинск",          slug: "chelyabinsk" },
  { label: "Новосибирск",        slug: "novosibirsk" },
  { label: "Рязань",             slug: "ryazan" },
  { label: "Брянск",             slug: "bryansk" },
  { label: "Альметьевск",        slug: "almetevsk" },
  { label: "Архангельск",        slug: "arhangelsk" },
  { label: "Астрахань",          slug: "astrahan" },
  { label: "Видное",             slug: "vidnoe" },
  { label: "Владимир",           slug: "vladimir" },
  { label: "Волжский",           slug: "volzhskiy" },
  { label: "Вологда",            slug: "vologda" },
  { label: "Зеленоград",         slug: "zelenograd" },
  { label: "Иваново",            slug: "ivanovo" },
  { label: "Ижевск",             slug: "izhevsk" },
  { label: "Йошкар-Ола",         slug: "yoshkar-ola" },
  { label: "Калининград",        slug: "kaliningrad" },
  { label: "Калуга",             slug: "kaluga" },
  { label: "Киров",              slug: "kirov" },
  { label: "Королев",            slug: "korolev" },
  { label: "Кострома",           slug: "kostroma" },
  { label: "Красногорск",        slug: "krasnogorsk" },
  { label: "Люберцы",            slug: "lubertsy" },
  { label: "Магнитогорск",       slug: "magnitogorsk" },
  { label: "Мурманск",           slug: "murmansk" },
  { label: "Мытищи",             slug: "mytishchi" },
  { label: "Набережные Челны",   slug: "naberezhnye-chelny" },
  { label: "Нальчик",            slug: "nalchik" },
  { label: "Нижнекамск",         slug: "nizhnekamsk" },
  { label: "Нижний Тагил",       slug: "nizhniy-tagil" },
  { label: "Новгород",           slug: "novgorod" },
  { label: "Новороссийск",       slug: "novorossiysk" },
  { label: "Одинцово",           slug: "odintsovo" },
  { label: "Орел",               slug: "orel" },
  { label: "Пенза",              slug: "penza" },
  { label: "Пермь",              slug: "perm" },
  { label: "Петрозаводск",       slug: "petrozavodsk" },
  { label: "Подольск",           slug: "podolsk" },
  { label: "Пушкино",            slug: "pushkino" },
  { label: "Раменское",          slug: "ramenskoe" },
  { label: "Ростов-на-Дону",     slug: "rostov-na-donu" },
  { label: "Саранск",            slug: "saransk" },
  { label: "Саратов",            slug: "saratov" },
  { label: "Серпухов",           slug: "serpuhov" },
  { label: "Севастополь",        slug: "sevastopol" },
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
  { label: "Ульяновск",          slug: "ulyanovsk" },
  { label: "Химки",              slug: "himki" },
  { label: "Чебоксары",          slug: "cheboksary" },
  { label: "Череповец",          slug: "cherepovets" },
  { label: "Чистополь",          slug: "chistopol" },
  { label: "Ярославль",          slug: "yaroslavl" },
]

export function WhereToGoBlock() {
  return (
    <section
      style={{
        backgroundColor: "#ffffff",
        borderTop: "1px solid #e5e7eb",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "clamp(2rem, 4vw, 3.5rem) clamp(1rem, 4vw, 2rem)",
        }}
      >
        {/* Heading */}
        <h2
          style={{
            fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
            fontWeight: 700,
            color: "var(--color-foreground)",
            marginBottom: "0.5rem",
            lineHeight: 1.2,
          }}
        >
          <span style={{ color: "#c0392b" }}>Куда</span> обратиться
        </h2>
        <p
          style={{
            fontSize: "clamp(0.875rem, 1.5vw, 1rem)",
            color: "#6b7280",
            marginBottom: "clamp(1.5rem, 3vw, 2.5rem)",
          }}
        >
          Выберите ваш регион для получения подробной информации
        </p>

        {/* City chips */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.625rem",
          }}
        >
          {REGIONS.map((region) => (
            <Link
              key={region.slug}
              href={`/region/${region.slug}`}
              style={{
                display: "inline-block",
                padding: "0.5rem 1.125rem",
                borderRadius: "999px",
                border: "1.5px solid #d1d5db",
                backgroundColor: "#f9fafb",
                color: "var(--color-foreground)",
                fontSize: "clamp(0.8rem, 1.2vw, 0.9375rem)",
                fontWeight: 500,
                textDecoration: "none",
                transition: "background-color 0.18s, border-color 0.18s, color 0.18s",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLAnchorElement
                el.style.backgroundColor = "#c0392b"
                el.style.borderColor = "#c0392b"
                el.style.color = "#ffffff"
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLAnchorElement
                el.style.backgroundColor = "#f9fafb"
                el.style.borderColor = "#d1d5db"
                el.style.color = "var(--color-foreground)"
              }}
            >
              {region.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
