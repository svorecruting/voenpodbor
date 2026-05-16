"use client"

import { useState } from "react"
import { Plus, Minus } from "lucide-react"
import { useSiteContent } from "@/lib/content-context"

export function FaqBlock() {
  const { content } = useSiteContent()
  const faqs = content.faqs
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i)

  const left  = faqs.filter((_, i) => i % 2 === 0)
  const right = faqs.filter((_, i) => i % 2 === 1)

  const Item = ({ item, idx }: { item: typeof faqs[0]; idx: number }) => {
    const isOpen = openIndex === idx
    return (
      <div className="border-b border-[#d6d8db]">
        <button
          onClick={() => toggle(idx)}
          className="w-full flex items-center justify-between gap-4 text-left group"
          aria-expanded={isOpen}
          style={{ padding: "clamp(0.65rem, 1.5vw, 1.25rem) 0", minHeight: 44 }}
        >
          <span style={{ color: "#1a1a1a", fontSize: "clamp(0.78rem, 1.1vw, 0.9375rem)", lineHeight: 1.4 }}>{item.question}</span>
          <span className="shrink-0 rounded-full border border-[#c5c7ca] flex items-center justify-center text-[#1a1a1a] group-hover:border-[#c0392b] group-hover:text-[#c0392b] transition-colors" style={{ width: 32, height: 32 }}>
            {isOpen ? <Minus size={14} /> : <Plus size={14} />}
          </span>
        </button>
        {isOpen && (
          <p style={{ color: "#555", fontSize: "clamp(0.72rem, 1vw, 0.875rem)", lineHeight: 1.6, paddingBottom: "1.25rem", paddingRight: "2.5rem" }}>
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
        paddingTop: "clamp(2rem, 4vw, 4rem)",
        paddingBottom: "clamp(2rem, 4vw, 4rem)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <h2
          className="font-bold text-[#1a1a1a] text-balance"
          style={{
            fontSize: "clamp(1.3rem, 3vw, 2rem)",
            marginBottom: "0.375rem",
          }}
        >
          Отвечаем на часто задаваемые{" "}
          <span style={{ color: "#c0392b" }}>вопросы</span>
        </h2>
        <p style={{ color: "#888", fontSize: "clamp(0.72rem, 1vw, 0.875rem)", marginBottom: "clamp(1.25rem, 3vw, 2rem)" }}>
          Нажмите по вопросу, чтобы получить на него ответ
        </p>

        <div
          className="border-t border-[#d6d8db]"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))",
            gap: "0 clamp(1.5rem, 4vw, 3rem)",
          }}
        >
          <div>{left.map((item, colIdx) => <Item key={colIdx} item={item} idx={colIdx * 2} />)}</div>
          <div>{right.map((item, colIdx) => <Item key={colIdx} item={item} idx={colIdx * 2 + 1} />)}</div>
        </div>
      </div>
    </section>
  )
}
