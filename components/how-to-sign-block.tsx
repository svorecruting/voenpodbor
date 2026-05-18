"use client"

import { Users, FileText, Scale, Heart } from "lucide-react"
import Image from "next/image"

const requirements = [
  {
    num: "01",
    icon: Users,
    title: "Возраст:",
    text: "От 18 до 55 лет. Образование не ниже 9 классов. Предпочтение — тем, кто служил или имеет подготовку",
  },
  {
    num: "02",
    icon: FileText,
    title: "Гражданство:",
    text: "Россия, а также иностранные граждане",
  },
  {
    num: "03",
    icon: Scale,
    title: "Отсутствие судимости по статьям:",
    text: "134, ч. 1 ст. 205.2, ч. 1–2 ст. 220, ч. 1 ст. 221, ч. 1 ст. 280, ст. 281–281.3 УК РФ",
  },
  {
    num: "04",
    icon: Heart,
    title: "Категория здоровья:",
    text: "А, Б, В, отсутствие заболеваний ВИЧ и других хронических недугов",
    link: { label: "смотреть список болезней", href: "#" },
  },
]

export function HowToSignBlock({ hideTitle = false }: { hideTitle?: boolean }) {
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
              className="font-bold"
              style={{
                fontSize: "clamp(1.6rem, 3.5vw, 2.5rem)",
                color: "#1a1a1a",
                marginBottom: "0.4rem",
                lineHeight: 1.2,
              }}
            >
              Как подписать{" "}
              <span style={{ color: "#c0392b" }}>контракт</span>
            </h1>
            <p style={{ fontSize: "clamp(0.85rem, 1.5vw, 1rem)", color: "#555", marginBottom: "clamp(2rem, 4vw, 3rem)" }}>
              пошаговая инструкция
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
              className="font-bold"
              style={{
                fontSize: "clamp(1.4rem, 2.8vw, 2rem)",
                color: "#c0392b",
                lineHeight: 1.25,
                marginBottom: "clamp(1.25rem, 2.5vw, 2rem)",
              }}
            >
              Требования и условия{" "}
              <span style={{ color: "#1a1a1a" }}>для службы по контракту</span>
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
                Оставьте заявку для консультации по состоянию вашей годности к контрактной службе
              </p>
            </div>

            <a
              href="#contract-form"
              style={{
                display: "inline-block",
                backgroundColor: "#c0392b",
                color: "#fff",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textDecoration: "none",
                textTransform: "uppercase",
                fontSize: "clamp(0.8rem, 1.3vw, 0.9rem)",
                padding: "clamp(0.8rem, 1.5vw, 1rem) clamp(1.5rem, 3vw, 2.5rem)",
                borderRadius: 4,
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#a93226")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#c0392b")}
            >
              Задать вопрос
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
                      backgroundColor: "#c0392b",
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
                  {req.link && (
                    <a
                      href={req.link.href}
                      style={{
                        fontSize: "clamp(0.72rem, 1.1vw, 0.8rem)",
                        color: "#c0392b",
                        textDecoration: "underline",
                      }}
                    >
                      {req.link.label}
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
