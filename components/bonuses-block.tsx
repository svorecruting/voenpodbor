"use client"

import Image from "next/image"
import { useSiteContent } from "@/lib/content-context"

export function BonusesBlock() {
  const { content } = useSiteContent()
  const items = content.bonuses

  return (
    <section className="w-full bg-white">
      <div
        className="container-fluid"
        style={{
          paddingTop: "clamp(2rem, 4vw, 4rem)",
          paddingBottom: "clamp(2rem, 4vw, 4rem)",
        }}
      >
        <h2
          className="font-bold text-foreground text-balance"
          style={{
            fontSize: "clamp(1.3rem, 3vw, 2.5rem)",
            marginBottom: "clamp(1.25rem, 3vw, 2.5rem)",
          }}
        >
          <span style={{ color: "#c0392b" }}>Премии</span>{" "}
          за выполненные задачи
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))",
            gap: "clamp(1rem, 2.5vw, 2rem)",
          }}
        >
          {items.map((item, index) => (
            <div key={index} className="flex items-center" style={{ gap: "clamp(0.75rem, 2vw, 1.5rem)" }}>
              {/* Icon */}
              <div
                className="flex-shrink-0 relative"
                style={{
                  width: "clamp(70px, 10vw, 140px)",
                  height: "clamp(40px, 6vw, 80px)",
                }}
              >
                <Image
                  src={item.iconSrc}
                  alt={item.iconAlt}
                  fill
                  className="object-contain"
                  unoptimized={item.iconSrc.startsWith("data:")}
                />
              </div>
              {/* Text */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                <span
                  className="font-bold text-foreground leading-tight"
                  style={{ fontSize: "clamp(1rem, 2vw, 1.75rem)" }}
                >
                  {item.amount}
                </span>
                <span
                  className="text-muted-foreground leading-snug"
                  style={{ fontSize: "clamp(0.75rem, 1.1vw, 0.9375rem)" }}
                >
                  {item.description}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
