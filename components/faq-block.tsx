"use client"

import { useState } from "react"
import { Plus, Minus } from "lucide-react"
import { useSiteContent } from "@/lib/content-context"

export function FaqBlock() {
  const { content } = useSiteContent()
  const faqs = content.faqs
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i)

  const Item = ({ item, idx }: { item: typeof faqs[0]; idx: number }) => {
    const isOpen = openIndex === idx
    return (
      <div className="border-b border-[#d6d8db]">
        <button
          onClick={() => toggle(idx)}
          className="w-full flex items-center justify-between gap-3 text-left group"
          aria-expanded={isOpen}
          style={{ padding: "clamp(0.7rem, 2vw, 1.25rem) 0", minHeight: 44 }}
        >
          <span style={{ color: "#1a1a1a", fontSize: "clamp(0.8rem, 2.5vw, 0.9375rem)", lineHeight: 1.4 }}>{item.question}</span>
          <span
            className="shrink-0 rounded-full border border-[#c5c7ca] flex items-center justify-center text-[#1a1a1a] group-hover:border-[#c0392b] group-hover:text-[#c0392b] transition-colors"
            style={{ width: 30, height: 30, minWidth: 30 }}
          >
            {isOpen ? <Minus size={13} /> : <Plus size={13} />}
          </span>
        </button>
        {isOpen && (
          <p style={{ color: "#555", fontSize: "clamp(0.75rem, 2vw, 0.875rem)", lineHeight: 1.6, paddingBottom: "1rem", paddingRight: "2rem" }}>
            {item.answer}
          </p>
        )}
      </div>
    )
  }

  return (
    <section
      style={{
        backgroundColor: "#f0f2f5",
        paddingLeft: "clamp(0.75rem, 3vw, 4rem)",
        paddingRight: "clamp(0.75rem, 3vw, 4rem)",
        paddingTop: "clamp(1.5rem, 4vw, 4rem)",
        paddingBottom: "clamp(1.5rem, 4vw, 4rem)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <h2
          className="capture-heading text-[#1a1a1a] text-balance"
          style={{
            fontSize: "clamp(1.4rem, 4.5vw, 2.4rem)", fontFamily: "'Capture it', sans-serif", fontWeight: 400,
            marginBottom: "0.3rem",
          }}
        >
          Отвечаем на часто задаваемые{" "}
          <span style={{ color: "#c0392b" }}>вопросы</span>
        </h2>
        <p style={{ color: "#888", fontSize: "clamp(0.75rem, 2.2vw, 0.875rem)", marginBottom: "clamp(1rem, 3vw, 2rem)" }}>
          Нажмите по вопросу, чтобы получить на него ответ
        </p>

        {/* Single column on mobile, two columns from 600px */}
        <div className="faq-grid border-t border-[#d6d8db]" style={{ display: "flex", flexDirection: "column" }}>
          <div className="faq-col">
            {faqs.filter((_, i) => i % 2 === 0).map((item, colIdx) => (
              <Item key={colIdx} item={item} idx={colIdx * 2} />
            ))}
          </div>
          <div className="faq-col">
            {faqs.filter((_, i) => i % 2 === 1).map((item, colIdx) => (
              <Item key={colIdx} item={item} idx={colIdx * 2 + 1} />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 600px) {
          .faq-grid {
            display: grid !important;
            grid-template-columns: 1fr 1fr;
            gap: 0 clamp(1.5rem, 4vw, 3rem);
          }
        }
      `}</style>
    </section>
  )
}
