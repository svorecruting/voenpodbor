"use client"

import { Users, FileText, Scale, Heart } from "lucide-react"
import Image from "next/image"
import { useSiteContent } from "@/lib/content-context"

const ICONS = [Users, FileText, Scale, Heart]

export function HowToSignBlock({ hideTitle = false }: { hideTitle?: boolean }) {
  const { content } = useSiteContent()
  const data = content.howToSign
  const requirements = data.cards.map((card, i) => ({
    ...card,
    icon: ICONS[i] ?? Users,
  }))

  return (
    <section style={{ backgroundColor: "#fff" }}>
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "clamp(2rem, 4vw, 3.5rem) clamp(1rem, 4vw, 2rem)",
        }}
      >
        {/* Header */}
        {!hideTitle && (
          <>
            <h1
              className="capture-heading"
              style={{
                fontFamily: "'Capture it', sans-serif",
                fontWeight: 400,
                fontSize: "clamp(1.7rem, 3.8vw, 2.7rem)",
                color: "#1a1a1a",
                marginBottom: "0.4rem",
                lineHeight: 1.2,
              }}
            >
              Как подписать{" "}
              <span style={{ color: "#4d675a" }}>{data.title.replace("Как подписать ", "")}</span>
            </h1>
            <p style={{ fontSize: "clamp(0.85rem, 1.5vw, 1rem)", color: "#555", marginBottom: "clamp(2rem, 4vw, 3rem)" }}>
              {data.subtitle}
            </p>
          </>
        )}

        {/* Two columns */}
        <div
          className="how-to-sign-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(1.5rem, 3vw, 3rem)",
            alignItems: "start",
          }}
        >
          {/* Left */}
          <div>
            <h2
              className="capture-heading"
              style={{
                fontSize: "clamp(1.5rem, 3vw, 2.3rem)",
                fontFamily: "'Capture it', sans-serif",
                fontWeight: 400,
                color: "#4d675a",
                lineHeight: 1.25,
                marginBottom: "clamp(1.25rem, 2.5vw, 2rem)",
              }}
            >
              {data.leftHeadingRed}{" "}
              <span style={{ color: "#1a1a1a" }}>{data.leftHeadingDark}</span>
            </h2>

            {/* Consultant */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                marginBottom: "clamp(1.25rem, 2.5vw, 2rem)",
              }}
            >
              <div style={{ position: "relative", flexShrink: 0 }}>
                <Image
                  src="/images/consultant.jpg"
                  alt="Консультант"
                  width={56}
                  height={56}
                  style={{ borderRadius: "50%", objectFit: "cover", width: 56, height: 56 }}
                />
                <span
                  style={{
                    position: "absolute",
                    bottom: 2,
                    right: 2,
                    width: 12,
                    height: 12,
                    backgroundColor: "#22c55e",
                    borderRadius: "50%",
                    border: "2px solid #fff",
                  }}
                />
              </div>
              <p style={{ fontSize: "clamp(0.78rem, 1.4vw, 0.9rem)", color: "#333", lineHeight: 1.5, maxWidth: 220 }}>
                {data.advisorCaption}
              </p>
            </div>

            <a
              href="https://t.me/+79150259894"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
                backgroundColor: "#4d675a",
                color: "#fff",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textDecoration: "none",
                textTransform: "uppercase",
                fontSize: "clamp(0.8rem, 1.3vw, 0.9rem)",
                padding: "clamp(0.8rem, 1.5vw, 1rem) clamp(1.5rem, 3vw, 2.5rem)",
                borderRadius: "0.75rem",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#3f5449")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#4d675a")}
            >
              {data.buttonLabel}
            </a>
          </div>

          {/* Right — 2×2 cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "clamp(0.75rem, 1.5vw, 1rem)",
            }}
          >
            {requirements.map((req) => {
              const Icon = req.icon
              return (
                <div
                  key={req.num}
                  style={{
                    backgroundColor: "#f4f5f7",
                    borderRadius: 8,
                    padding: "clamp(0.75rem, 1.5vw, 1.25rem)",
                    position: "relative",
                  }}
                >
                  {/* Icon top-left */}
                  <div style={{ marginBottom: "0.5rem" }}>
                    <Icon size={28} color="#1a1a1a" strokeWidth={1.5} />
                  </div>

                  {/* Number badge top-right */}
                  <div
                    style={{
                      position: "absolute",
                      top: "clamp(0.6rem, 1vw, 0.9rem)",
                      right: "clamp(0.6rem, 1vw, 0.9rem)",
                      backgroundColor: "#4d675a",
                      color: "#fff",
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      borderRadius: 20,
                      padding: "0.15rem 0.45rem",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {req.num}
                  </div>

                  <p
                    className="font-bold"
                    style={{ fontSize: "clamp(0.78rem, 1.2vw, 0.875rem)", color: "#1a1a1a", marginBottom: "0.25rem" }}
                  >
                    {req.title}
                  </p>
                  <p style={{ fontSize: "clamp(0.72rem, 1.1vw, 0.8rem)", color: "#333", lineHeight: 1.5 }}>
                    {req.text}
                  </p>
                  {req.linkLabel && req.linkHref && (
                    <a
                      href={req.linkHref}
                      style={{
                        fontSize: "clamp(0.72rem, 1.1vw, 0.8rem)",
                        color: "#4d675a",
                        textDecoration: "underline",
                      }}
                    >
                      {req.linkLabel}
                    </a>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          .how-to-sign-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
