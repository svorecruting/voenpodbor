"use client"

import Image from "next/image"
import { useState } from "react"
import { ChevronDown, Send } from "lucide-react"

const navItems = [
  { label: "Вакансии", hasDropdown: true },
  { label: "Выплаты", hasDropdown: false },
  { label: "Условия", hasDropdown: false },
  { label: "Регионы", hasDropdown: true },
  { label: "Информация", hasDropdown: true },
  { label: "О компании", hasDropdown: true },
]

export function SiteHeader() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-[1400px] mx-auto px-4 h-14 flex items-center gap-4">

        {/* Logo */}
        <a href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 relative">
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <rect width="40" height="40" rx="4" fill="#1e1e1e"/>
              <text x="50%" y="58%" dominantBaseline="middle" textAnchor="middle" fill="white" fontSize="22" fontWeight="bold" fontFamily="Arial">Z</text>
            </svg>
          </div>
          <span className="font-bold text-sm text-[#1a1a1a] tracking-wide uppercase whitespace-nowrap">
            КОНТРАКТ НА <span className="text-[#c0392b]">СВО</span>
          </span>
        </a>

        {/* Nav */}
        <nav className="flex items-center gap-1 flex-1 justify-center">
          {navItems.map((item) => (
            <button
              key={item.label}
              onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.label)}
              onMouseLeave={() => setActiveDropdown(null)}
              className="flex items-center gap-0.5 px-2.5 py-1.5 text-sm text-[#1a1a1a] hover:text-[#c0392b] transition-colors whitespace-nowrap rounded-md hover:bg-gray-50"
            >
              {item.label}
              {item.hasDropdown && <ChevronDown size={14} className="mt-px opacity-60" />}
            </button>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2 shrink-0">

          {/* Phone */}
          <a
            href="tel:+78001234567"
            className="text-sm font-medium text-[#1a1a1a] hover:text-[#c0392b] transition-colors whitespace-nowrap"
          >
            8 800 123-45-67
          </a>

          {/* Max012 square button */}
          <button
            className="w-9 h-9 rounded-lg overflow-hidden border border-gray-200 shrink-0 hover:opacity-90 transition-opacity"
            aria-label="Куратор"
          >
            <Image
              src="/max012.webp"
              alt="Куратор"
              width={36}
              height={36}
              className="w-full h-full object-cover"
            />
          </button>

          {/* Telegram button */}
          <a
            href="https://t.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 bg-[#c0392b] hover:bg-[#a93226] text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors whitespace-nowrap"
          >
            <Send size={14} />
            Написать
          </a>
        </div>
      </div>
    </header>
  )
}
