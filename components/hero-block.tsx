"use client"

import Image from "next/image"
import { FileText, Plane, Shirt, Coins } from "lucide-react"
import { useSiteContent } from "@/lib/content-context"

const features = [
  { icon: FileText, title: "Предоставляем\nиндивидуальное отношение" },
  { icon: Plane,    title: "Оплатим проезд\nи проживание" },
  { icon: Shirt,    title: "Современная экипировка\nи вооружение" },
  { icon: Coins,    title: "Подберем регион с\nвыгодными условиями" },
]

export function HeroBlock() {
  const { content } = useSiteContent()
  const hero = content.hero

  return (
    <section
      className="w-full font-sans"
      style={{
        paddingLeft: "clamp(0.75rem, 3vw, 4rem)",
        paddingRight: "clamp(0.75rem, 3vw, 4rem)",
        paddingTop: "clamp(0.75rem, 2vw, 2rem)",
        paddingBottom: "clamp(0.75rem, 2vw, 2rem)",
      }}
    >
      {/* Hero card */}
      <div
        className="relative w-full rounded-2xl overflow-hidden hero-card"
        style={{ backgroundColor: "var(--hero-bg)" }}
      >
        {/* Glow */}
        <div
          className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none"
          style={{
            width: "clamp(150px, 40vw, 520px)",
            height: "clamp(150px, 40vw, 520px)",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(80,60,40,0.55) 0%, rgba(30,20,10,0.25) 55%, transparent 75%)",
          }}
        />

        {/* Content row */}
        <div className="relative z-10 flex w-full hero-content-row" style={{ alignItems: "stretch" }}>
          {/* Left: text + CTA */}
          <div
            className="hero-text-col"
            style={{
              flex: "1 1 0",
              minWidth: 0,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "clamp(1.25rem, 5vw, 4rem) clamp(1rem, 4vw, 3rem)",
            }}
          >
            <h1
              className="text-white font-bold leading-tight text-balance"
              style={{
                fontSize: "clamp(1.25rem, 4vw, 2.75rem)",
                marginBottom: "clamp(0.5rem, 2vw, 1.5rem)",
              }}
            >
              {hero.heading}
              <span
                className="block font-normal"
                style={{
                  fontSize: "clamp(1rem, 3.2vw, 2.2rem)",
                  marginTop: "clamp(0.15rem, 0.5vw, 0.4rem)",
                }}
              >
                {hero.subheading}
              </span>
            </h1>

            <p
              className="text-gray-300 leading-relaxed"
              style={{
                fontSize: "clamp(0.8rem, 2vw, 1rem)",
                marginBottom: "clamp(1rem, 3vw, 2.5rem)",
              }}
            >
              {hero.bodyText}
            </p>

            <button
              className="inline-flex items-center justify-center font-semibold text-white transition-colors focus:outline-none"
              style={{
                backgroundColor: "var(--cta-red)",
                fontSize: "clamp(0.85rem, 2vw, 1rem)",
                padding: "clamp(0.65rem, 2vw, 1rem) clamp(1.25rem, 4vw, 2.5rem)",
                borderRadius: "clamp(0.4rem, 1vw, 0.6rem)",
                alignSelf: "flex-start",
                minHeight: 44,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = "var(--cta-red-hover)"
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = "var(--cta-red)"
              }}
            >
              {hero.ctaLabel}
            </button>
          </div>

          {/* Right: soldier image */}
          <div
            className="hero-soldier-col"
            style={{
              flexShrink: 0,
              width: "clamp(120px, 32vw, 460px)",
              position: "relative",
              alignSelf: "stretch",
              minHeight: "clamp(200px, 40vw, 500px)",
            }}
          >
            <Image
              src={hero.heroImage}
              alt="Военнослужащий"
              fill
              className="object-cover object-top"
              unoptimized={hero.heroImage.startsWith("data:")}
              priority
            />
          </div>
        </div>
      </div>

      {/* Features — 2 cols on mobile, 4 on wider screens */}
      <div
        className="hero-features"
        style={{
          marginTop: "clamp(1rem, 3vw, 2.5rem)",
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "clamp(0.75rem, 2vw, 1.5rem)",
        }}
      >
        {features.map((feat) => {
          const Icon = feat.icon
          return (
            <div key={feat.title} className="flex items-start" style={{ gap: "clamp(0.5rem, 1.5vw, 0.75rem)" }}>
              <div
                className="flex-shrink-0 rounded-md flex items-center justify-center"
                style={{
                  width: "clamp(34px, 6vw, 44px)",
                  height: "clamp(34px, 6vw, 44px)",
                  backgroundColor: "oklch(0.88 0 0)",
                }}
              >
                <Icon size={18} strokeWidth={1.5} className="text-foreground" />
              </div>
              <p
                className="text-foreground font-medium leading-snug whitespace-pre-line"
                style={{ fontSize: "clamp(0.72rem, 2vw, 0.9375rem)" }}
              >
                {feat.title}
              </p>
            </div>
          )
        })}
      </div>

      <style>{`
        .hero-card { min-height: clamp(200px, 45vw, 500px); }
        /* Stack text full-width, hide soldier below 480px */
        @media (max-width: 480px) {
          .hero-soldier-col { display: none !important; }
          .hero-card { min-height: unset; }
        }
        /* 4-col features from 600px */
        @media (min-width: 600px) {
          .hero-features { grid-template-columns: repeat(4, 1fr) !important; }
        }
      `}</style>
    </section>
  )
}
