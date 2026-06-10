"use client"

import Image from "next/image"
import { useSiteContent } from "@/lib/content-context"

export function ExtraRewardsBlock() {
  const { content } = useSiteContent()
  const items = content.extraRewards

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
            fontSize: "clamp(1.4rem, 4.5vw, 2.4rem)", fontFamily: "'Capture it', sans-serif", fontWeight: 400,
            marginBottom: "clamp(1rem, 3vw, 2.5rem)",
          }}
        >
          Дополнительные{" "}
          <span style={{ color: "#4d675a" }}>вознаграждения</span>
        </h2>

        {/* 2 cols always on mobile, 4 from 600px */}
        <div
          className="extra-rewards-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "clamp(1rem, 3vw, 1.75rem)",
          }}
        >
          {items.map((item, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <div className="flex items-center" style={{ gap: "clamp(0.4rem, 2vw, 0.75rem)" }}>
                <div
                  className="relative shrink-0"
                  style={{
                    width: "clamp(40px, 8vw, 56px)",
                    height: "clamp(40px, 8vw, 56px)",
                  }}
                >
                  <Image
                    src={item.iconSrc}
                    alt={item.iconAlt}
                    fill
                    sizes="56px"
                    className="object-contain"
                    unoptimized={item.iconSrc.startsWith("data:")}
                  />
                </div>
                <span
                  className="font-bold text-gray-900 leading-tight"
                  style={{ fontSize: "clamp(0.85rem, 2.5vw, 1.25rem)" }}
                >
                  {item.amount}
                </span>
              </div>
              <p
                className="text-gray-500 leading-snug"
                style={{ fontSize: "clamp(0.72rem, 1.8vw, 0.875rem)" }}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (min-width: 600px) {
          .extra-rewards-grid { grid-template-columns: repeat(4, 1fr) !important; }
        }
      `}</style>
    </section>
  )
}
