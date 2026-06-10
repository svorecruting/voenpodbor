"use client"

import Link from "next/link"
import { FileText, Plane, Shirt, Coins } from "lucide-react"
import { useSiteContent } from "@/lib/content-context"

const features = [
  { icon: FileText, title: "Предоставляем\nиндивидуальное отношение" },
  { icon: Plane,    title: "Оплатим проезд\nи проживание" },
  { icon: Shirt,    title: "Современная экипировка\nи вооружение" },
  { icon: Coins,    title: "Подберем регион с\nвыгодными условиями" },
]

interface HeroBlockProps {
  headingOverride?: string
}

export function HeroBlock({ headingOverride }: HeroBlockProps = {}) {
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
      {/* Hero card — soldier image is an <img> for LCP prioritisation */}
      <div
        className="relative w-full rounded-2xl overflow-hidden hero-card"
        style={{ backgroundColor: "var(--hero-bg)" }}
      >
        {/* Real <img> so browser assigns fetchpriority="high" and reports it as LCP */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={hero.heroImage}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 pointer-events-none select-none hero-soldier-img"
          style={{ objectFit: "contain", objectPosition: "right bottom", width: "100%", height: "100%" }}
        />

        {/* Desktop: left→right gradient. Mobile: top→bottom via CSS class override */}
        <div className="absolute inset-0 pointer-events-none hero-overlay" />

        {/* Content — text only, left-aligned, z above overlay */}
        <div className="relative z-10 flex w-full" style={{ alignItems: "stretch" }}>
          <div
            className="hero-text-col"
            style={{
              flex: "0 1 clamp(260px, 55%, 680px)",
              minWidth: 0,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "clamp(1.25rem, 5vw, 4rem) clamp(1rem, 4vw, 3rem)",
            }}
          >
            <h1
              className="text-white capture-heading leading-tight text-balance"
              style={{
                fontFamily: "'Capture it', sans-serif",
                fontWeight: 400,
                fontSize: "clamp(1.4rem, 4.5vw, 3rem)",
                marginBottom: "clamp(0.5rem, 2vw, 1.5rem)",
              }}
            >
              {headingOverride ?? hero.heading}
              <span
                className="block"
                style={{
                  fontFamily: "'Capture it', sans-serif",
                  fontWeight: 400,
                  fontSize: "clamp(1.05rem, 3.4vw, 2.3rem)",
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

            <Link
              href="https://t.me/+79150259894"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center font-semibold text-white transition-colors focus:outline-none"
              style={{
                backgroundColor: "var(--cta-red)",
                fontSize: "clamp(0.85rem, 2vw, 1rem)",
                padding: "clamp(0.65rem, 2vw, 1rem) clamp(1.25rem, 4vw, 2.5rem)",
                borderRadius: "clamp(0.4rem, 1vw, 0.6rem)",
                alignSelf: "flex-start",
                minHeight: 44,
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "var(--cta-red-hover)"
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "var(--cta-red)"
              }}
            >
              {hero.ctaLabel}
            </Link>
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
        /* ── Desktop ── */
        .hero-card {
          min-height: clamp(220px, 45vw, 500px);
        }
        .hero-soldier-img {
          object-fit: contain;
          object-position: right bottom;
          width: 100%;
          height: 100%;
        }
        .hero-overlay {
          background: linear-gradient(to right,
            rgba(26,18,10,1) 0%,
            rgba(26,18,10,1) 30%,
            rgba(26,18,10,0.85) 45%,
            rgba(26,18,10,0.5) 60%,
            rgba(26,18,10,0.1) 75%,
            rgba(26,18,10,0) 85%
          );
        }

        /* ── Mobile: soldier fills full card, text floats above via top→bottom gradient ── */
        @media (max-width: 480px) {
          .hero-card {
            min-height: unset;
          }
          .hero-soldier-img {
            object-fit: contain;
            object-position: center bottom;
          }
          .hero-text-col {
            padding-bottom: clamp(2.5rem, 10vw, 4rem) !important;
          }
          .hero-overlay {
            background: linear-gradient(to bottom,
              rgba(26,18,10,0.9) 0%,
              rgba(26,18,10,0.75) 50%,
              rgba(26,18,10,0.3) 80%,
              rgba(26,18,10,0) 100%
            );
          }
        }

        @media (min-width: 600px) {
          .hero-features { grid-template-columns: repeat(4, 1fr) !important; }
        }
      `}</style>
    </section>
  )
}
