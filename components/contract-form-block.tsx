"use client"

import { useState } from "react"
import { useSiteContent } from "@/lib/content-context"

export function ContractFormBlock() {
  const { content } = useSiteContent()
  const data = content.contractForm
  const questions = data.questions

  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [telegram, setTelegram] = useState("")
  const [agreed, setAgreed] = useState(true)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (!agreed || !name || !phone) return

    const lines: string[] = []
    lines.push("📋 Новая заявка на консультацию")
    lines.push("")
    lines.push(`👤 Имя: ${name}`)
    lines.push(`📞 Телефон: ${phone}`)
    if (telegram) lines.push(`✈️ Telegram: ${telegram}`)

    const text = encodeURIComponent(lines.join("\n"))
    window.open(`https://t.me/+79150259894?text=${text}`, "_blank")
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
              className="capture-heading text-balance"
              style={{
                fontFamily: "'Capture it', sans-serif",
                fontWeight: 400,
                fontSize: "clamp(1.9rem, 4.5vw, 3rem)",
                color: "#fff",
                lineHeight: 1.2,
                marginBottom: "clamp(1.5rem, 3vw, 2.5rem)",
              }}
            >
              {data.heading.split("\n").map((line, i, arr) => (
                <span key={i}>
                  {line}
                  {i < arr.length - 1 && <br />}
                </span>
              ))}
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
              {data.subtitle.split("\n").map((line, i, arr) => (
                <span key={i}>
                  {line}
                  {i < arr.length - 1 && <br />}
                </span>
              ))}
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
                      backgroundColor: "#4d675a",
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
                backgroundColor: "#4d675a",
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
              {data.successHeading}
            </p>
            <p style={{ color: "#aaa", fontFamily: "var(--font-inter), Inter, sans-serif" }}>
              {data.successBody}
            </p>
          </div>
        ) : (
          <div>
            <div
              className="contract-form-row"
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
                  backgroundColor: "#4d675a",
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
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#3f5449")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#4d675a")}
              >
                {data.submitLabel}
              </button>
            </div>

            {/* Checkbox */}
            <button
              onClick={() => setAgreed((v) => !v)}
              className="contract-form-checkbox"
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
                  border: "2px solid #4d675a",
                  backgroundColor: agreed ? "#4d675a" : "transparent",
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
                  {data.consentText}
                </span>
              </span>
            </button>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 639px) {
          .contract-form-row {
            flex-direction: column !important;
            align-items: center !important;
          }
          .contract-form-row input,
          .contract-form-row > div,
          .contract-form-row button[type="submit"],
          .contract-form-row button {
            flex: none !important;
            width: 100% !important;
            max-width: 360px;
            box-sizing: border-box;
          }
          .contract-form-checkbox {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  )
}
