"use client"

import Image from "next/image"
import { useSiteContent } from "@/lib/content-context"

export function BonusesBlock() {
  const { content } = useSiteContent()
  const items = content.bonuses

  return (
    <section className="w-full bg-white">
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          paddingLeft: "clamp(0.75rem, 3vw, 4rem)",
          paddingRight: "clamp(0.75rem, 3vw, 4rem)",
          paddingTop: "clamp(1.5rem, 4vw, 4rem)",
          paddingBottom: "clamp(1.5rem, 4vw, 4rem)",
        }}
      >
        <h2
          className="capture-heading text-foreground text-balance"
          style={{
            fontSize: "clamp(1.4rem, 4.5vw, 2.8rem)", fontFamily: "'Capture it', sans-serif", fontWeight: 400,
            marginBottom: "clamp(1rem, 3vw, 2.5rem)",
          }}
        >
          <span style={{ color: "#4d675a" }}>Премии</span>{" "}
          за выполненные задачи
        </h2>

        {/* 1 col on mobile → 2 cols from 500px */}
        <div
          className="bonuses-grid"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "clamp(1rem, 3vw, 2rem)",
          }}
        >
          {items.map((item, index) => (
            <div key={index} className="flex items-center" style={{ gap: "clamp(0.75rem, 3vw, 1.5rem)" }}>
              {/* Icon */}
              <div
                className="flex-shrink-0 relative"
                style={{
                  width: "clamp(80px, 18vw, 140px)",
                  height: "clamp(46px, 10vw, 80px)",
                }}
              >
                <Image
                  src={item.iconSrc}
                  alt={item.iconAlt}
                  fill
                  sizes="140px"
                  className="object-contain"
                  unoptimized={item.iconSrc.startsWith("data:")}
                />
              </div>
              {/* Text */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.2rem", minWidth: 0 }}>
                <span
                  className="font-bold text-foreground leading-tight"
                  style={{ fontSize: "clamp(1rem, 3.5vw, 1.75rem)" }}
                >
                  {item.amount}
                </span>
                <span
                  className="text-muted-foreground leading-snug"
                  style={{ fontSize: "clamp(0.78rem, 2vw, 0.9375rem)" }}
                >
                  {item.description}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (min-width: 500px) {
          .bonuses-grid {
            display: grid !important;
            grid-template-columns: 1fr 1fr;
            gap: clamp(1rem, 3vw, 2rem) clamp(1rem, 4vw, 3rem);
          }
        }
      `}</style>
    </section>
  )
}
