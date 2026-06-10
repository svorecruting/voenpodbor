"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useSiteContent } from "@/lib/content-context"

const CITY_TO_SLUG: Record<string, string> = {
  "Москва": "moskva",
  "Нижний Новгород": "nijniy-novgorod",
  "Краснодар": "krasnodar",
  "Казань": "kazan",
  "Курск": "kursk",
  "Белгород": "belgorod",
  "Екатеринбург": "ekaterinburg",
  "Тюмень": "tyumen",
  "Балашиха": "balashiha",
  "Санкт-Петербург": "sankt-peterburg",
  "Самара": "samara",
  "Уфа": "ufa",
  "Волгоград": "volgograd",
  "Воронеж": "voronezh",
  "Оренбург": "orenburg",
  "Челябинск": "chelyabinsk",
  "Новосибирск": "novosibirsk",
  "Рязань": "ryazan",
  "Брянск": "bryansk",
  "Альметьевск": "almetevsk",
  "Архангельск": "arhangelsk",
  "Астрахань": "astrahan",
  "Видное": "vidnoe",
  "Владимир": "vladimir",
  "Волжский": "volzhskiy",
  "Вологда": "vologda",
  "Зеленоград": "zelenograd",
  "Иваново": "ivanovo",
  "Ижевск": "izhevsk",
  "Йошкар-Ола": "yoshkar-ola",
  "Калининград": "kaliningrad",
  "Калуга": "kaluga",
  "Киров": "kirov",
  "Королев": "korolev",
  "Кострома": "kostroma",
  "Красногорск": "krasnogorsk",
  "Люберцы": "lubertsy",
  "Магнитогорск": "magnitogorsk",
  "Мурманск": "murmansk",
  "Мытищи": "mytishchi",
  "Набережные Челны": "naberezhnye-chelny",
  "Нальчик": "nalchik",
  "Нижнекамск": "nizhnekamsk",
  "Нижний Тагил": "nizhniy-tagil",
  "Новгород": "novgorod",
  "Новороссийск": "novorossiysk",
  "Одинцово": "odintsovo",
  "Орел": "orel",
  "Пенза": "penza",
  "Череповец": "cherepovets",
  "Сочи": "sochi",
  "Серпухов": "serpuhov",
  "Тамбов": "tambov",
  "Чистополь": "chistopol",
  "Химки": "himki",
  "Саранск": "saransk",
  "Ульяновск": "ulyanovsk",
  "Ставрополь": "stavropol",
  "Смоленск": "smolensk",
  "Старый Оскол": "staryy-oskol",
  "Таганрог": "taganrog",
  "Подольск": "podolsk",
  "Пушкино": "pushkino",
  "Тверь": "tver",
  "Севастополь": "sevastopol",
  "Раменское": "ramenskoe",
  "Тольятти": "tolyatti",
  "Саратов": "saratov",
  "Ярославль": "yaroslavl",
  "Тула": "tula",
  "Сургут": "surgut",
  "Пермь": "perm",
  "Чебоксары": "cheboksary",
  "Ростов-на-Дону": "rostov-na-donu",
  "Сыктывкар": "syktyvkar",
  "Петрозаводск": "petrozavodsk",
}

function getVisible(w: number) {
  if (w < 480) return 1
  if (w < 720) return 2
  return 3
}

export function RegionsBlock() {
  const { content } = useSiteContent()
  const reg = content.regions

  const [startIndex, setStartIndex] = useState(0)
  const [visible, setVisible] = useState(3)

  useEffect(() => {
    const update = () => setVisible(getVisible(window.innerWidth))
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [])

  // Reset index if content changes (e.g. regions removed)
  useEffect(() => {
    setStartIndex(0)
  }, [reg.regions.length])

  const canPrev = startIndex > 0
  const canNext = startIndex + visible < reg.regions.length
  const prev = () => { if (canPrev) setStartIndex((i) => i - 1) }
  const next = () => { if (canNext) setStartIndex((i) => i + 1) }
  const shown = reg.regions.slice(startIndex, startIndex + visible)

  return (
    <section
      className="bg-white"
      style={{
        paddingLeft: "clamp(0.75rem, 3vw, 4rem)",
        paddingRight: "clamp(0.75rem, 3vw, 4rem)",
        paddingTop: "clamp(1.5rem, 4vw, 4rem)",
        paddingBottom: "clamp(1.5rem, 4vw, 4rem)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <h2
          className="capture-heading text-balance"
          style={{
            fontFamily: "'Capture it', sans-serif",
            fontWeight: 400,
            fontSize: "clamp(1.4rem, 4.5vw, 2.4rem)",
            marginBottom: "clamp(1rem, 3vw, 2.5rem)",
          }}
        >
          <span style={{ color: "#4d675a" }}>
            {reg.heading.split(" ")[0]}
          </span>{" "}
          <span style={{ color: "#1a1a1a" }}>
            {reg.heading.split(" ").slice(1).join(" ")}
          </span>
        </h2>

        <div style={{ display: "flex", alignItems: "flex-start", gap: "clamp(0.5rem, 1.5vw, 1rem)" }}>
          <button
            onClick={prev}
            disabled={!canPrev}
            className="flex-shrink-0 rounded-full bg-[#3a3a3a] hover:bg-[#555] flex items-center justify-center text-white transition-colors"
            aria-label="Назад"
            style={{
              width: "clamp(32px, 5vw, 44px)",
              height: "clamp(32px, 5vw, 44px)",
              opacity: canPrev ? 1 : 0.25,
              marginTop: "clamp(3rem, 8vw, 4.5rem)",
            }}
          >
            <ChevronLeft size={18} />
          </button>

          <div
            style={{
              flex: 1,
              display: "grid",
              gridTemplateColumns: `repeat(${visible}, 1fr)`,
              gap: "clamp(0.5rem, 2vw, 1.25rem)",
            }}
          >
            {shown.map((city) => (
              <div key={city.name} style={{ display: "flex", flexDirection: "column", gap: "0.5rem", alignItems: visible === 1 ? "center" : "flex-start" }}>
                <div className="relative w-full rounded-xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
                  <Image
                    src={city.image}
                    alt={city.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                    unoptimized={city.image.startsWith("data:")}
                  />
                </div>
                <p style={{ color: "#1a1a1a", fontSize: "clamp(0.8rem, 2.5vw, 1.125rem)", fontWeight: 400, textAlign: visible === 1 ? "center" : "left", width: "100%" }}>
                  {city.name}
                </p>
                <Link
                  href={CITY_TO_SLUG[city.name] ? `/region/${CITY_TO_SLUG[city.name]}` : "/regions"}
                  className="bg-[#4d675a] hover:bg-[#3f5449] text-white font-medium rounded-md transition-colors"
                  style={{
                    padding: "clamp(0.35rem, 1.5vw, 0.5rem) clamp(0.65rem, 2vw, 1rem)",
                    fontSize: "clamp(0.72rem, 2vw, 0.875rem)",
                    minHeight: 40,
                    display: "inline-flex",
                    alignItems: "center",
                    textDecoration: "none",
                  }}
                >
                  Подробнее
                </Link>
              </div>
            ))}
          </div>

          <button
            onClick={next}
            disabled={!canNext}
            className="flex-shrink-0 rounded-full bg-[#3a3a3a] hover:bg-[#555] flex items-center justify-center text-white transition-colors"
            aria-label="Вперёд"
            style={{
              width: "clamp(32px, 5vw, 44px)",
              height: "clamp(32px, 5vw, 44px)",
              opacity: canNext ? 1 : 0.25,
              marginTop: "clamp(3rem, 8vw, 4.5rem)",
            }}
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <div style={{ display: "flex", justifyContent: "center", marginTop: "clamp(1.25rem, 3vw, 3rem)" }}>
          <Link
            href="/regions"
            className="bg-[#4d675a] hover:bg-[#3f5449] text-white font-bold rounded-xl transition-colors"
            style={{
              padding: "clamp(0.65rem, 2vw, 1rem) clamp(2rem, 8vw, 5rem)",
              fontSize: "clamp(0.82rem, 2.5vw, 1rem)",
              minHeight: 44,
              width: "clamp(200px, 60%, 400px)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              textDecoration: "none",
            }}
          >
            {reg.buttonLabel}
          </Link>
        </div>
      </div>
    </section>
  )
}
