"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useSiteContent } from "@/lib/content-context"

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

        <div style={{ display: "flex", alignItems: "center", gap: "clamp(0.5rem, 1.5vw, 1rem)" }}>
          <button
            onClick={prev}
            disabled={!canPrev}
            className="flex-shrink-0 rounded-full bg-[#3a3a3a] hover:bg-[#555] flex items-center justify-center text-white transition-colors"
            aria-label="Назад"
            style={{
              width: "clamp(32px, 5vw, 44px)",
              height: "clamp(32px, 5vw, 44px)",
              opacity: canPrev ? 1 : 0.25,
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
              <div key={city.name} style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <div className="relative w-full rounded-xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
                  <Image
                    src={city.image}
                    alt={city.name}
                    fill
                    className="object-cover"
                    unoptimized={city.image.startsWith("data:")}
                  />
                </div>
                <p style={{ color: "#1a1a1a", fontSize: "clamp(0.8rem, 2.5vw, 1.125rem)", fontWeight: 400 }}>
                  {city.name}
                </p>
                <button
                  className="self-start bg-[#4d675a] hover:bg-[#3f5449] text-white font-medium rounded-md transition-colors"
                  style={{
                    padding: "clamp(0.35rem, 1.5vw, 0.5rem) clamp(0.65rem, 2vw, 1rem)",
                    fontSize: "clamp(0.72rem, 2vw, 0.875rem)",
                    minHeight: 40,
                  }}
                >
                  Подробнее
                </button>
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
            }}
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <div style={{ display: "flex", justifyContent: "center", marginTop: "clamp(1.25rem, 3vw, 3rem)" }}>
          <button
            className="bg-[#4d675a] hover:bg-[#3f5449] text-white font-bold rounded-xl transition-colors"
            style={{
              padding: "clamp(0.65rem, 2vw, 1rem) clamp(2rem, 8vw, 5rem)",
              fontSize: "clamp(0.82rem, 2.5vw, 1rem)",
              minHeight: 44,
              width: "clamp(200px, 60%, 400px)",
            }}
          >
            {reg.buttonLabel}
          </button>
        </div>
      </div>
    </section>
  )
}
