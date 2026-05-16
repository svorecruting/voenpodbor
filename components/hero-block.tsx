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
        paddingTop: "clamp(1rem, 2.5vw, 2.5rem)",
        paddingBottom: "clamp(1rem, 2.5vw, 2.5rem)",
      }}
    >
      {/* Hero card */}
      <div
        className="relative w-full rounded-2xl overflow-hidden"
        style={{
          backgroundColor: "var(--hero-bg)",
          minHeight: "clamp(260px, 45vw, 500px)",
        }}
      >
        {/* Glow */}
        <div
          className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none"
          style={{
            width: "clamp(200px, 40vw, 520px)",
            height: "clamp(200px, 40vw, 520px)",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(80,60,40,0.55) 0%, rgba(30,20,10,0.25) 55%, transparent 75%)",
          }}
        />

        {/* Spark particles */}
        <svg
          className="absolute right-0 top-0 h-full w-1/2 pointer-events-none opacity-60"
          viewBox="0 0 500 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {[
            { cx: 220, cy: 80, r: 2 }, { cx: 350, cy: 60, r: 1.5 },
            { cx: 410, cy: 130, r: 2.5 }, { cx: 160, cy: 160, r: 1.5 },
            { cx: 470, cy: 200, r: 2 }, { cx: 190, cy: 340, r: 1.5 },
            { cx: 430, cy: 380, r: 2 }, { cx: 300, cy: 420, r: 1.5 },
            { cx: 250, cy: 50, r: 1 }, { cx: 480, cy: 310, r: 1.5 },
            { cx: 140, cy: 250, r: 2 }, { cx: 370, cy: 460, r: 1 },
            { cx: 100, cy: 400, r: 1.5 }, { cx: 460, cy: 90, r: 1 },
            { cx: 320, cy: 150, r: 1 },
          ].map((s, i) => (
            <circle key={i} cx={s.cx} cy={s.cy} r={s.r} fill="#f5a623" />
          ))}
        </svg>

        {/* Content */}
        <div className="relative z-10 flex w-full h-full" style={{ alignItems: "stretch" }}>
          {/* Left: text + CTA */}
          <div
            style={{
              flex: "1 1 0",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "clamp(1.25rem, 4vw, 4rem) clamp(1rem, 3vw, 3rem)",
              maxWidth: "min(100%, 560px)",
            }}
          >
            <h1
              className="text-white font-bold leading-tight text-balance"
              style={{
                fontSize: "clamp(1.35rem, 3.5vw, 2.75rem)",
                marginBottom: "clamp(0.75rem, 2vw, 1.5rem)",
              }}
            >
              {hero.heading}
              <span
                className="block font-normal"
                style={{
                  fontSize: "clamp(1.1rem, 2.8vw, 2.2rem)",
                  marginTop: "clamp(0.2rem, 0.5vw, 0.4rem)",
                }}
              >
                {hero.subheading}
              </span>
            </h1>

            <p
              className="text-gray-300 leading-relaxed"
              style={{
                fontSize: "clamp(0.8rem, 1.2vw, 1rem)",
                marginBottom: "clamp(1rem, 3vw, 2.5rem)",
              }}
            >
              {hero.bodyText}
            </p>

            <button
              className="inline-flex items-center justify-center font-semibold text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              style={{
                backgroundColor: "var(--cta-red)",
                fontSize: "clamp(0.85rem, 1.3vw, 1.0625rem)",
                padding: "clamp(0.65rem, 1.5vw, 1rem) clamp(1.25rem, 3vw, 2.5rem)",
                borderRadius: "clamp(0.4rem, 0.8vw, 0.6rem)",
                width: "fit-content",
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

          {/* Right: soldier — hides below ~520px via flex shrink */}
          <div
            className="hero-soldier-col"
            style={{
              flexShrink: 0,
              width: "clamp(160px, 35vw, 460px)",
              position: "relative",
              alignSelf: "stretch",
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

      {/* Features row — auto-fit, min 180px */}
      <div
        style={{
          marginTop: "clamp(1.25rem, 3vw, 2.5rem)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(180px, 100%), 1fr))",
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
                  width: "clamp(36px, 5vw, 44px)",
                  height: "clamp(36px, 5vw, 44px)",
                  backgroundColor: "oklch(0.88 0 0)",
                }}
              >
                <Icon size={20} strokeWidth={1.5} className="text-foreground" />
              </div>
              <p
                className="text-foreground font-medium leading-snug whitespace-pre-line"
                style={{ fontSize: "clamp(0.8rem, 1.1vw, 0.9375rem)" }}
              >
                {feat.title}
              </p>
            </div>
          )
        })}
      </div>

      <style>{`
        /* Hide soldier image column below 500px to prevent text overflow */
        @media (max-width: 500px) {
          .hero-soldier-col { display: none; }
        }
      `}</style>
    </section>
  )
}
