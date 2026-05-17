"use client"

import { useState } from "react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { SiteContentProvider } from "@/lib/content-context"

const REGIONS = [
  "Москва",
  "Нижний Новгород",
  "Краснодар",
  "Казань",
  "Курск",
  "Белгород",
  "Екатеринбург",
  "Тюмень",
  "Балашиха",
  "Санкт-Петербург",
  "Самара",
  "Уфа",
  "Волгоград",
  "Воронеж",
  "Оренбург",
  "Челябинск",
  "Новосибирск",
  "Рязань",
  "Брянск",
  "Альметьевск",
  "Архангельск",
  "Астрахань",
  "Видное",
  "Владимир",
  "Волжский",
  "Вологда",
  "Зеленоград",
  "Иваново",
  "Ижевск",
  "Йошкар-Ола",
  "Калининград",
  "Калуга",
  "Киров",
  "Королев",
  "Кострома",
  "Красногорск",
  "Люберцы",
  "Магнитогорск",
  "Мурманск",
  "Мытищи",
  "Набережные Челны",
  "Нальчик",
  "Нижнекамск",
  "Нижний Тагил",
  "Новгород",
  "Новороссийск",
  "Одинцово",
  "Орел",
  "Пенза",
  "Череповец",
  "Сочи",
  "Серпухов",
  "Тамбов",
  "Чистополь",
  "Химки",
  "Саранск",
  "Ульяновск",
  "Ставрополь",
  "Смоленск",
  "Старый Оскол",
  "Таганрог",
  "Подольск",
  "Пушкино",
  "Тверь",
  "Севастополь",
  "Раменское",
  "Тольятти",
  "Саратов",
  "Ярославль",
  "Тула",
  "Сургут",
  "Пермь",
  "Чебоксары",
  "Ростов-на-Дону",
  "Сыктывкар",
  "Петрозаводск",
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
            {REGIONS.map((region) => (
              <a
                key={region}
                href={`#region-${region.toLowerCase().replace(/\s+/g, "-")}`}
                onMouseEnter={() => setHovered(region)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  padding: "0.5rem 1rem",
                  borderRadius: "0.5rem",
                  border: `1.5px solid ${hovered === region ? "#c0392b" : "#c0392b"}`,
                  background: hovered === region ? "#c0392b" : "#fff",
                  color: hovered === region ? "#fff" : "#1a1a1a",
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
                {region}
              </a>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </SiteContentProvider>
  )
}
