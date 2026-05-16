"use client"

import Image from "next/image"
import { FileText, Plane, Shirt, Coins } from "lucide-react"

const features = [
  {
    icon: FileText,
    title: "Предоставляем\nиндивидуальное отношение",
  },
  {
    icon: Plane,
    title: "Оплатим проезд\nи проживание",
  },
  {
    icon: Shirt,
    title: "Современная экипировка\nи вооружение",
  },
  {
    icon: Coins,
    title: "Подберем регион с\nвыгодными условиями",
  },
]

export function HeroBlock() {
  return (
    <section className="w-full px-4 py-8 md:px-8 lg:px-12 font-sans">
      {/* Hero card */}
      <div
        className="relative w-full rounded-2xl overflow-hidden"
        style={{ backgroundColor: "var(--hero-bg)", minHeight: 480 }}
      >
        {/* Glow circle behind soldier */}
        <div
          className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none"
          style={{
            width: 520,
            height: 520,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(80,60,40,0.55) 0%, rgba(30,20,10,0.25) 55%, transparent 75%)",
          }}
        />

        {/* Spark particles (SVG overlay) */}
        <svg
          className="absolute right-0 top-0 h-full w-1/2 pointer-events-none opacity-60"
          viewBox="0 0 500 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {[
            { cx: 220, cy: 80, r: 2 },
            { cx: 350, cy: 60, r: 1.5 },
            { cx: 410, cy: 130, r: 2.5 },
            { cx: 160, cy: 160, r: 1.5 },
            { cx: 470, cy: 200, r: 2 },
            { cx: 190, cy: 340, r: 1.5 },
            { cx: 430, cy: 380, r: 2 },
            { cx: 300, cy: 420, r: 1.5 },
            { cx: 250, cy: 50, r: 1 },
            { cx: 480, cy: 310, r: 1.5 },
            { cx: 140, cy: 250, r: 2 },
            { cx: 370, cy: 460, r: 1 },
            { cx: 100, cy: 400, r: 1.5 },
            { cx: 460, cy: 90, r: 1 },
            { cx: 320, cy: 150, r: 1 },
          ].map((s, i) => (
            <circle key={i} cx={s.cx} cy={s.cy} r={s.r} fill="#f5a623" />
          ))}
        </svg>

        {/* Content grid */}
        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-stretch w-full h-full">
          {/* Left: text + CTA */}
          <div className="flex-1 flex flex-col justify-center px-8 py-12 lg:py-16 lg:px-12 max-w-xl">
            <h1
              className="text-white font-bold leading-tight text-balance mb-6"
              style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)" }}
            >
              Контракт на СВО в 2026
              <span
                className="block font-normal mt-1"
                style={{ fontSize: "clamp(1.5rem, 2.8vw, 2.25rem)" }}
              >
                подпиши и заработай до 7 000 000 руб. за год службы
              </span>
            </h1>

            <p className="text-gray-300 leading-relaxed mb-10" style={{ fontSize: "clamp(0.9rem, 1.2vw, 1rem)" }}>
              Заключи официальный контракт с Министерством обороны и получи
              единовременную выплату до{" "}
              <strong className="text-white">4 000 000 руб.</strong> и ежемесячно
              от <strong className="text-white">210 000 руб.</strong>
            </p>

            <button
              className="inline-flex items-center justify-center font-semibold text-white rounded-lg px-10 py-4 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              style={{
                backgroundColor: "var(--cta-red)",
                fontSize: "1.0625rem",
                width: "fit-content",
              }}
              onMouseEnter={(e) => {
                ;(e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  "var(--cta-red-hover)"
              }}
              onMouseLeave={(e) => {
                ;(e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  "var(--cta-red)"
              }}
            >
              Записаться на службу
            </button>
          </div>

          {/* Right: soldier image */}
          <div className="hidden lg:flex items-end justify-center flex-shrink-0" style={{ width: 460 }}>
            <div className="relative w-full h-full" style={{ minHeight: 480 }}>
              <Image
                src="/soldier.jpg"
                alt="Военнослужащий"
                fill
                className="object-cover object-top"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Features row */}
      <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 px-2">
        {features.map((feat) => {
          const Icon = feat.icon
          return (
            <div key={feat.title} className="flex items-start gap-3">
              <div
                className="flex-shrink-0 rounded-md flex items-center justify-center"
                style={{
                  width: 44,
                  height: 44,
                  backgroundColor: "oklch(0.88 0 0)",
                }}
              >
                <Icon size={22} strokeWidth={1.5} className="text-foreground" />
              </div>
              <p
                className="text-foreground font-medium leading-snug whitespace-pre-line"
                style={{ fontSize: "0.9375rem" }}
              >
                {feat.title}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
