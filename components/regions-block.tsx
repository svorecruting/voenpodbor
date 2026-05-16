"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"

const cities = [
  { name: "Санкт-Петербург", image: "/cities/spb.jpg" },
  { name: "Нижний Новгород", image: "/cities/nn.jpg" },
  { name: "Краснодар",       image: "/cities/krasnodar.jpg" },
  { name: "Казань",          image: "/cities/kazan.jpg" },
  { name: "Уфа",             image: "/cities/ufa.jpg" },
  { name: "Тюмень",          image: "/cities/tyumen.jpg" },
  { name: "Челябинск",       image: "/cities/chelyabinsk.jpg" },
  { name: "Самара",          image: "/cities/samara.jpg" },
]

export function RegionsBlock() {
  // Show 3 cards on wide, 2 on medium, 1 on narrow — tracked by JS via container width
  const [startIndex, setStartIndex] = useState(0)
  const [visible, setVisible] = useState(3)

  // Compute visible count based on grid auto-fit behaviour
  // We mirror it manually: minCard = 200px
  const getVisible = () => {
    if (typeof window === "undefined") return 3
    const w = window.innerWidth
    if (w < 540) return 1
    if (w < 800) return 2
    return 3
  }

  const canPrev = startIndex > 0
  const canNext = startIndex + visible < cities.length

  const prev = () => { if (canPrev) setStartIndex((i) => i - 1) }
  const next = () => { if (canNext) setStartIndex((i) => i + 1) }

  const shown = cities.slice(startIndex, startIndex + visible)

  return (
    <section
      className="bg-white"
      style={{
        paddingLeft: "clamp(0.75rem, 3vw, 4rem)",
        paddingRight: "clamp(0.75rem, 3vw, 4rem)",
        paddingTop: "clamp(2rem, 4vw, 4rem)",
        paddingBottom: "clamp(2rem, 4vw, 4rem)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <h2
          className="font-bold text-balance"
          style={{
            fontSize: "clamp(1.3rem, 3vw, 2rem)",
            marginBottom: "clamp(1.5rem, 3vw, 2.5rem)",
          }}
        >
          <span style={{ color: "#c0392b" }}>Регионы</span>{" "}
          <span style={{ color: "#1a1a1a" }}>для отправки</span>
        </h2>

        <div className="relative">
          {/* Arrows — positioned outside if space allows */}
          <button
            onClick={prev}
            disabled={!canPrev}
            className="absolute z-10 rounded-full bg-[#3a3a3a] hover:bg-[#555] flex items-center justify-center text-white transition-colors"
            aria-label="Назад"
            style={{
              left: "clamp(-40px, -3vw, -52px)",
              top: "30%",
              width: "clamp(32px, 4vw, 48px)",
              height: "clamp(32px, 4vw, 48px)",
              opacity: canPrev ? 1 : 0,
              pointerEvents: canPrev ? "auto" : "none",
            }}
          >
            <ChevronLeft size={20} />
          </button>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(200px, 100%), 1fr))",
              gap: "clamp(0.75rem, 2vw, 1.5rem)",
            }}
          >
            {shown.map((city) => (
              <div key={city.name} style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
                <div className="relative w-full rounded-xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
                  <Image src={city.image} alt={city.name} fill className="object-cover" />
                </div>
                <p style={{ color: "#1a1a1a", fontSize: "clamp(0.875rem, 1.3vw, 1.125rem)", fontWeight: 400 }}>
                  {city.name}
                </p>
                <button
                  className="self-start bg-[#c0392b] hover:bg-[#a93226] text-white font-medium rounded-md transition-colors"
                  style={{
                    padding: "clamp(0.35rem, 0.8vw, 0.5rem) clamp(0.75rem, 1.5vw, 1rem)",
                    fontSize: "clamp(0.72rem, 1vw, 0.875rem)",
                    minHeight: 44,
                  }}
                >
                  Подробнее
                </button>
              </div>
            ))}
            {/* Phantom cells to keep grid stable */}
            {shown.length < visible && Array.from({ length: visible - shown.length }).map((_, i) => (
              <div key={`ph-${i}`} />
            ))}
          </div>

          <button
            onClick={next}
            disabled={!canNext}
            className="absolute z-10 rounded-full bg-[#3a3a3a] hover:bg-[#555] flex items-center justify-center text-white transition-colors"
            aria-label="Вперёд"
            style={{
              right: "clamp(-40px, -3vw, -52px)",
              top: "30%",
              width: "clamp(32px, 4vw, 48px)",
              height: "clamp(32px, 4vw, 48px)",
              opacity: canNext ? 1 : 0,
              pointerEvents: canNext ? "auto" : "none",
            }}
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div style={{ display: "flex", justifyContent: "center", marginTop: "clamp(1.5rem, 3vw, 3rem)" }}>
          <button
            className="bg-[#c0392b] hover:bg-[#a93226] text-white font-bold rounded-xl transition-colors"
            style={{
              padding: "clamp(0.65rem, 1.5vw, 1rem) clamp(2rem, 6vw, 5rem)",
              fontSize: "clamp(0.8rem, 1.2vw, 1rem)",
              minHeight: 44,
              width: "clamp(200px, 50%, 400px)",
            }}
          >
            Все регионы
          </button>
        </div>
      </div>
    </section>
  )
}
