"use client"

import Image from "next/image"
import { useState } from "react"
import { ChevronDown, Send, Menu, X } from "lucide-react"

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
  const [mobileOpen, setMobileOpen] = useState(false)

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

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 flex-1 justify-center">
          {navItems.map((item) => (
            <button
              key={item.label}
              onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.label)}
              onMouseLeave={() => setActiveDropdown(null)}
              className="flex items-center gap-0.5 px-2.5 py-1.5 text-sm text-[#1a1a1a] hover:text-[#c0392b] transition-colors whitespace-nowrap rounded-md hover:bg-gray-50 min-h-[44px]"
            >
              {item.label}
              {item.hasDropdown && <ChevronDown size={14} className="mt-px opacity-60" />}
            </button>
          ))}
        </nav>

        {/* Right side — desktop */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <a
            href="tel:+78001234567"
            className="text-sm font-medium text-[#1a1a1a] hover:text-[#c0392b] transition-colors whitespace-nowrap min-h-[44px] flex items-center"
          >
            8 800 123-45-67
          </a>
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
          <a
            href="https://t.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 bg-[#c0392b] hover:bg-[#a93226] text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors whitespace-nowrap min-h-[44px]"
          >
            <Send size={14} />
            Написать
          </a>
        </div>

        {/* Mobile right: telegram + burger */}
        <div className="flex lg:hidden items-center gap-2 ml-auto shrink-0">
          <a
            href="https://t.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 bg-[#c0392b] hover:bg-[#a93226] text-white text-sm font-semibold px-3 py-2 rounded-lg transition-colors min-h-[44px]"
          >
            <Send size={14} />
            Написать
          </a>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
            className="flex items-center justify-center w-11 h-11 rounded-lg border border-gray-200 text-[#1a1a1a] hover:bg-gray-50 transition-colors"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile nav drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-4 pb-4">
          <nav className="flex flex-col gap-1 pt-2">
            {navItems.map((item) => (
              <button
                key={item.label}
                className="flex items-center justify-between w-full px-3 py-3 text-sm text-[#1a1a1a] hover:text-[#c0392b] hover:bg-gray-50 rounded-md transition-colors text-left min-h-[44px]"
              >
                {item.label}
                {item.hasDropdown && <ChevronDown size={14} className="opacity-60" />}
              </button>
            ))}
          </nav>
          <div className="mt-3 pt-3 border-t border-gray-100 flex flex-col gap-2">
            <a
              href="tel:+78001234567"
              className="flex items-center px-3 py-3 text-sm font-medium text-[#1a1a1a] hover:text-[#c0392b] transition-colors min-h-[44px]"
            >
              8 800 123-45-67
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
