"use client"

import { useState } from "react"
import { Plus, Minus } from "lucide-react"
import { useSiteContent } from "@/lib/content-context"

export function FaqBlock() {
  const { content } = useSiteContent()
  const faqs = content.faqs
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i)

  // Split into two columns
  const left = faqs.filter((_, i) => i % 2 === 0)
  const right = faqs.filter((_, i) => i % 2 === 1)

  const Item = ({ item, idx }: { item: typeof faqs[0]; idx: number }) => {
    const isOpen = openIndex === idx
    return (
      <div className="border-b border-[#d6d8db]">
        <button
          onClick={() => toggle(idx)}
          className="w-full flex items-center justify-between gap-4 py-4 text-left group min-h-[44px]"
          aria-expanded={isOpen}
        >
          <span className="text-[#1a1a1a] text-[15px] leading-snug">{item.question}</span>
          <span className="shrink-0 w-8 h-8 rounded-full border border-[#c5c7ca] flex items-center justify-center text-[#1a1a1a] group-hover:border-[#c0392b] group-hover:text-[#c0392b] transition-colors">
            {isOpen ? <Minus size={14} /> : <Plus size={14} />}
          </span>
        </button>
        {isOpen && (
          <p className="text-[#555] text-[14px] leading-relaxed pb-5 pr-10">{item.answer}</p>
        )}
      </div>
    )
  }

  return (
    <section className="bg-[#f0f2f5] py-14 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-1">
          Отвечаем на часто задаваемые{" "}
          <span className="text-[#c0392b]">вопросы</span>
        </h2>
        <p className="text-[#888] text-sm mb-8">Нажмите по вопросу, чтобы получить на него ответ</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 border-t border-[#d6d8db]">
          <div>{left.map((item, colIdx) => <Item key={colIdx} item={item} idx={colIdx * 2} />)}</div>
          <div>{right.map((item, colIdx) => <Item key={colIdx} item={item} idx={colIdx * 2 + 1} />)}</div>
        </div>
      </div>
    </section>
  )
}
