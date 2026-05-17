"use client"

import { useState } from "react"

export function ContractFormBlock() {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [telegram, setTelegram] = useState("")
  const [agreed, setAgreed] = useState(true)
  const [submitted, setSubmitted] = useState(false)

  const questions = [
    "В какие войска вас могут взять?",
    "Какие выплаты вам положены?",
    "Что требуется перед подписанием контракта?",
    "Сколько это займёт времени?",
  ]

  const handleSubmit = () => {
    if (!agreed || !name || !phone) return
    setSubmitted(true)
  }

  return (
    <section
      style={{
        backgroundColor: "#1e1e1e",
        padding: "clamp(2.5rem, 5vw, 5rem) clamp(1rem, 4vw, 2.5rem)",
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
        }}
      >
        {/* Top: two columns */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "clamp(2rem, 5vw, 4rem)",
            alignItems: "flex-start",
            marginBottom: "clamp(2.5rem, 4vw, 4rem)",
          }}
        >
          {/* Left */}
          <div style={{ flex: "1 1 340px" }}>
            <h2
              className="font-bold text-balance"
              style={{
                fontFamily: "var(--font-manrope), Manrope, sans-serif",
                fontSize: "clamp(1.75rem, 4vw, 3rem)",
                color: "#fff",
                lineHeight: 1.2,
                marginBottom: "clamp(1.5rem, 3vw, 2.5rem)",
              }}
            >
              Оставить заявку<br />
              на службу по контракту
            </h2>

            <p
              style={{
                fontFamily: "var(--font-inter), Inter, sans-serif",
                fontSize: "clamp(0.9rem, 1.5vw, 1.125rem)",
                color: "#d0d0d0",
                marginBottom: "clamp(1.25rem, 2.5vw, 2rem)",
                lineHeight: 1.5,
              }}
            >
              На консультации наш<br />
              специалист ответит на вопросы:
            </p>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "clamp(0.75rem, 1.5vw, 1rem)",
              }}
            >
              {questions.map((q, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "clamp(0.75rem, 1.5vw, 1rem)",
                  }}
                >
                  <span
                    style={{
                      flexShrink: 0,
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      backgroundColor: "#c0392b",
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--font-manrope), Manrope, sans-serif",
                      fontWeight: 700,
                      fontSize: "0.8125rem",
                    }}
                  >
                    {i + 1}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter), Inter, sans-serif",
                      fontSize: "clamp(0.875rem, 1.3vw, 1rem)",
                      color: "#e0e0e0",
                      lineHeight: 1.5,
                      paddingTop: 3,
                    }}
                  >
                    {q}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: emblem */}
          <div
            style={{
              flex: "0 1 360px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Russian Military Emblem SVG */}
            <svg
              viewBox="0 0 400 450"
              style={{
                width: "clamp(200px, 30vw, 360px)",
                height: "auto",
                opacity: 0.92,
              }}
              aria-label="Герб Министерства обороны РФ"
            >
              {/* Shield */}
              <path
                d="M200 40 C200 40 320 80 340 180 C360 280 280 370 200 410 C120 370 40 280 60 180 C80 80 200 40 200 40Z"
                fill="#c0392b"
                stroke="#fff"
                strokeWidth="3"
              />
              {/* Shield inner border */}
              <path
                d="M200 60 C200 60 310 96 328 185 C346 274 272 358 200 394 C128 358 54 274 72 185 C90 96 200 60 200 60Z"
                fill="none"
                stroke="#fff"
                strokeWidth="2"
                strokeDasharray="4 2"
              />
              {/* Saint George silhouette (simple) */}
              <g fill="#fff">
                {/* Horse body */}
                <ellipse cx="200" cy="230" rx="40" ry="24" transform="rotate(-15 200 230)" />
                {/* Horse head */}
                <circle cx="230" cy="200" r="14" />
                {/* Rider body */}
                <ellipse cx="205" cy="195" rx="12" ry="18" />
                {/* Rider head */}
                <circle cx="205" cy="175" r="10" />
                {/* Lance */}
                <line x1="215" y1="165" x2="250" y2="270" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
                {/* Horse legs */}
                <line x1="175" y1="245" x2="165" y2="280" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
                <line x1="190" y1="250" x2="182" y2="286" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
                <line x1="215" y1="248" x2="220" y2="284" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
                <line x1="228" y1="240" x2="238" y2="276" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
              </g>

              {/* Left wing */}
              <g fill="#fff" opacity="0.9">
                <path d="M200 130 C200 130 120 100 60 130 C30 160 40 200 60 220 C80 240 120 230 140 210 C160 190 175 170 200 160Z" />
                <path d="M200 170 C200 170 100 150 50 190 C30 215 45 250 70 260 C95 270 130 255 150 235 C170 215 185 195 200 185Z" opacity="0.6" />
                <path d="M200 210 C200 210 90 200 50 240 C35 265 55 295 80 300 C105 305 140 285 160 262 C175 244 190 228 200 222Z" opacity="0.4" />
              </g>

              {/* Right wing (mirrored) */}
              <g fill="#fff" opacity="0.9">
                <path d="M200 130 C200 130 280 100 340 130 C370 160 360 200 340 220 C320 240 280 230 260 210 C240 190 225 170 200 160Z" />
                <path d="M200 170 C200 170 300 150 350 190 C370 215 355 250 330 260 C305 270 270 255 250 235 C230 215 215 195 200 185Z" opacity="0.6" />
                <path d="M200 210 C200 210 310 200 350 240 C365 265 345 295 320 300 C295 305 260 285 240 262 C225 244 210 228 200 222Z" opacity="0.4" />
              </g>

              {/* Crown */}
              <g fill="#fff">
                <path d="M175 55 L185 30 L200 45 L215 30 L225 55 L210 50 L200 65 L190 50 Z" />
                <circle cx="185" cy="28" r="4" />
                <circle cx="200" cy="22" r="5" />
                <circle cx="215" cy="28" r="4" />
              </g>

              {/* Second and third heads (simplified) */}
              <g fill="#fff" opacity="0.85">
                {/* Left head */}
                <circle cx="130" cy="100" r="18" />
                <path d="M118 88 L124 70 L130 82 L136 70 L142 88Z" />
                {/* Right head */}
                <circle cx="270" cy="100" r="18" />
                <path d="M258 88 L264 70 L270 82 L276 70 L282 88Z" />
              </g>

              {/* Sword (vertical) */}
              <g stroke="#fff" strokeWidth="3" fill="#fff">
                <line x1="200" y1="380" x2="200" y2="430" />
                <line x1="188" y1="395" x2="212" y2="395" />
                <ellipse cx="200" cy="432" rx="6" ry="4" />
              </g>

              {/* Wreath bottom */}
              <g fill="none" stroke="#fff" strokeWidth="2" opacity="0.7">
                <path d="M140 390 C120 370 110 350 115 330" />
                <path d="M150 395 C125 378 112 358 118 338" />
                <path d="M260 390 C280 370 290 350 285 330" />
                <path d="M250 395 C275 378 288 358 282 338" />
              </g>
            </svg>
          </div>
        </div>

        {/* Form row */}
        {submitted ? (
          <div
            style={{
              textAlign: "center",
              padding: "2rem",
              color: "#fff",
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: "50%",
                backgroundColor: "#c0392b",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 1rem",
              }}
            >
              <svg width="24" height="20" viewBox="0 0 24 20" fill="none">
                <path d="M2 10L8 16L22 2" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p
              style={{
                fontFamily: "var(--font-manrope), Manrope, sans-serif",
                fontSize: "clamp(1.1rem, 2vw, 1.5rem)",
                fontWeight: 700,
                marginBottom: "0.5rem",
              }}
            >
              Заявка отправлена!
            </p>
            <p style={{ color: "#aaa", fontFamily: "var(--font-inter), Inter, sans-serif" }}>
              Наш специалист свяжется с вами в ближайшее время.
            </p>
          </div>
        ) : (
          <div>
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                gap: "clamp(0.5rem, 1vw, 0.75rem)",
                marginBottom: "clamp(0.75rem, 1.5vw, 1rem)",
                flexWrap: "wrap",
              }}
            >
              {/* Name */}
              <input
                type="text"
                placeholder="Ваше имя"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{
                  flex: "1 1 150px",
                  padding: "0 clamp(1rem, 2vw, 1.25rem)",
                  borderRadius: "0.75rem",
                  border: "none",
                  backgroundColor: "#fff",
                  color: "#1a1a1a",
                  fontFamily: "var(--font-inter), Inter, sans-serif",
                  fontSize: "clamp(0.875rem, 1.1vw, 1rem)",
                  outline: "none",
                  height: 56,
                }}
              />

              {/* Phone */}
              <div
                style={{
                  flex: "1 1 180px",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.375rem",
                  padding: "0 clamp(1rem, 2vw, 1.25rem)",
                  borderRadius: "0.75rem",
                  backgroundColor: "#fff",
                  height: 56,
                }}
              >
                <span style={{ fontSize: "1.125rem", lineHeight: 1 }}>&#127479;&#127482;</span>
                <span style={{ color: "#888", fontSize: "0.7rem" }}>&#9662;</span>
                <input
                  type="tel"
                  placeholder="+7 (000) 000-00-00"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  style={{
                    flex: 1,
                    border: "none",
                    outline: "none",
                    backgroundColor: "transparent",
                    color: "#1a1a1a",
                    fontFamily: "var(--font-inter), Inter, sans-serif",
                    fontSize: "clamp(0.875rem, 1.1vw, 1rem)",
                    minWidth: 0,
                  }}
                />
              </div>

              {/* Telegram */}
              <input
                type="text"
                placeholder="Никнейм в Telegram (@"
                value={telegram}
                onChange={(e) => setTelegram(e.target.value)}
                style={{
                  flex: "1 1 180px",
                  padding: "0 clamp(1rem, 2vw, 1.25rem)",
                  borderRadius: "0.75rem",
                  border: "none",
                  backgroundColor: "#fff",
                  color: "#1a1a1a",
                  fontFamily: "var(--font-inter), Inter, sans-serif",
                  fontSize: "clamp(0.875rem, 1.1vw, 1rem)",
                  outline: "none",
                  height: 56,
                }}
              />

              {/* Submit */}
              <button
                onClick={handleSubmit}
                style={{
                  flex: "0 0 auto",
                  padding: "0 clamp(1.5rem, 2.5vw, 2.5rem)",
                  borderRadius: "0.75rem",
                  border: "none",
                  backgroundColor: "#c0392b",
                  color: "#fff",
                  fontFamily: "var(--font-manrope), Manrope, sans-serif",
                  fontSize: "clamp(0.75rem, 1vw, 0.875rem)",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  height: 56,
                  whiteSpace: "nowrap",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#a93226")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#c0392b")}
              >
                Получить консультацию
              </button>
            </div>

            {/* Checkbox */}
            <button
              onClick={() => setAgreed((v) => !v)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.625rem",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 0,
              }}
            >
              <span
                style={{
                  flexShrink: 0,
                  width: 18,
                  height: 18,
                  borderRadius: 3,
                  border: "2px solid #c0392b",
                  backgroundColor: agreed ? "#c0392b" : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {agreed && (
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-inter), Inter, sans-serif",
                  fontSize: "clamp(0.75rem, 1.1vw, 0.875rem)",
                  color: "#aaa",
                }}
              >
                Я принимаю{" "}
                <span style={{ textDecoration: "underline", color: "#ccc" }}>
                  условия передачи информации
                </span>
              </span>
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
