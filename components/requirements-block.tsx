"use client"

import { useSiteContent } from "@/lib/content-context"

// Static SVG icons per card index
const CARD_ICONS = [
  <svg key="0" width="32" height="32" viewBox="0 0 36 36" fill="none" stroke="#555" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="13" cy="12" r="4.5"/><circle cx="23" cy="12" r="4.5"/>
    <path d="M2 30c0-5 4-9 11-9"/><path d="M34 30c0-5-4-9-11-9"/>
    <path d="M13 21c0-5 10-5 10 0"/>
  </svg>,
  <svg key="1" width="32" height="32" viewBox="0 0 36 36" fill="none" stroke="#555" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="6" y="4" width="24" height="28" rx="2"/><path d="M12 14h12M12 20h8"/>
    <circle cx="18" cy="9" r="2.5"/>
  </svg>,
  <svg key="2" width="32" height="32" viewBox="0 0 36 36" fill="none" stroke="#555" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 4L6 9v10c0 7 5 12 12 14 7-2 12-7 12-14V9L18 4z"/>
    <path d="M12 18l4 4 8-8"/>
  </svg>,
  <svg key="3" width="32" height="32" viewBox="0 0 36 36" fill="none" stroke="#555" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 31s-13-8-13-17a8 8 0 0116 0 8 8 0 0116 0c0 9-13 17-13 17z"/>
    <path d="M18 14v8M14 18h8"/>
  </svg>,
]

export function RequirementsBlock() {
  const { content } = useSiteContent()
  const req = content.requirements

  // Split heading at the red part
  const headingRedEnd = req.heading.indexOf(" для ")
  const redPart = headingRedEnd > -1 ? req.heading.slice(0, headingRedEnd) : req.heading
  const blackPart = headingRedEnd > -1 ? req.heading.slice(headingRedEnd) : ""

  return (
    <section style={{ background: "#f0f2f5", paddingTop: "clamp(1.5rem,4vw,4rem)", paddingBottom: "clamp(1.5rem,4vw,4rem)" }}>
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          paddingLeft: "clamp(0.75rem,3vw,4rem)",
          paddingRight: "clamp(0.75rem,3vw,4rem)",
        }}
      >
        <div className="req-outer" style={{ display: "flex", flexDirection: "column", gap: "clamp(1.5rem, 4vw, 3rem)", alignItems: "start" }}>

          {/* Left column */}
          <div style={{ width: "100%" }}>
            <h2
              className="capture-heading leading-tight text-balance"
              style={{
                fontFamily: "'Capture it', sans-serif",
                fontWeight: 400,
                fontSize: "clamp(1.4rem, 4.5vw, 2.6rem)",
                marginBottom: "clamp(1rem, 3vw, 2rem)",
              }}
            >
              <span style={{ color: "#4d675a" }}>{redPart}</span>
              <span style={{ color: "#111" }}>{blackPart}</span>
            </h2>

            <div style={{ display: "flex", alignItems: "start", gap: "0.75rem", marginBottom: "clamp(1rem, 2vw, 1.5rem)" }}>
              <div className="relative flex-shrink-0">
                <img
                  src="/advisor.jpg"
                  alt="Консультант"
                  style={{
                    width: "clamp(44px, 8vw, 56px)",
                    height: "clamp(44px, 8vw, 56px)",
                    borderRadius: "50%",
                    objectFit: "cover",
                  }}
                />
                <span
                  className="absolute border-2 border-white rounded-full"
                  style={{ width: 12, height: 12, background: "#22c55e", bottom: 2, right: 2 }}
                />
              </div>
              <p style={{ fontSize: "clamp(0.78rem, 2.2vw, 0.875rem)", color: "#444", lineHeight: 1.6 }}>
                {req.advisorCaption}
              </p>
            </div>

            <a
              href="https://t.me/+79150259894"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center text-white font-bold uppercase tracking-widest hover:opacity-90 transition-opacity"
              style={{
                borderRadius: "0.75rem",
                background: "#4d675a",
                padding: "clamp(0.65rem, 2vw, 1.25rem)",
                fontSize: "clamp(0.72rem, 2vw, 0.875rem)",
                letterSpacing: "0.1em",
                minHeight: 44,
                lineHeight: "1.5",
                textDecoration: "none",
              }}
            >
              {req.buttonLabel}
            </a>
          </div>

          {/* Right — 2×2 cards grid */}
          <div
            className="req-cards"
            style={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "clamp(0.75rem, 2vw, 1rem)",
            }}
          >
            {req.cards.map((card, idx) => (
              <div
                key={card.num}
                className="rounded-2xl relative"
                style={{ background: "#e8eaed", padding: "clamp(0.875rem, 2.5vw, 1.25rem)" }}
              >
                <div style={{ marginBottom: "clamp(0.75rem, 2vw, 1.5rem)", opacity: 0.7 }}>
                  {CARD_ICONS[idx % CARD_ICONS.length]}
                </div>
                <span
                  className="absolute text-white font-bold rounded-full"
                  style={{
                    background: "#4d675a",
                    top: "clamp(0.75rem, 1.5vw, 1.25rem)",
                    right: "clamp(0.75rem, 1.5vw, 1.25rem)",
                    fontSize: "clamp(0.62rem, 1.5vw, 0.75rem)",
                    padding: "0.2rem 0.5rem",
                  }}
                >
                  {card.num}
                </span>
                <p className="font-bold mb-1" style={{ color: "#111", fontSize: "clamp(0.78rem, 2vw, 0.875rem)" }}>{card.title}</p>
                <p className="leading-relaxed" style={{ color: "#444", fontSize: "clamp(0.72rem, 1.8vw, 0.875rem)" }}>{card.desc}</p>
                {card.link && (
                  <a href="#" className="underline inline-block mt-1" style={{ color: "#111", fontSize: "clamp(0.72rem, 1.8vw, 0.875rem)" }}>
                    {card.link}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 600px) {
          .req-outer { flex-direction: row !important; }
          .req-outer > div:first-child { width: clamp(220px, 30%, 340px) !important; flex-shrink: 0; }
          .req-cards { flex: 1; }
        }
      `}</style>
    </section>
  )
}
