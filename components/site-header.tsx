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
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100 shadow-sm">
      <div
        style={{
          width: "100%",
          maxWidth: 1280,
          margin: "0 auto",
          paddingLeft: "clamp(1.5rem, 5vw, 5rem)",
          paddingRight: "clamp(1.5rem, 5vw, 5rem)",
          display: "flex",
          alignItems: "center",
          gap: "clamp(0.5rem, 2vw, 1.5rem)",
          height: "clamp(3rem, 7vw, 3.75rem)",
        }}
      >
        {/* Logo */}
        <a href="/" className="flex items-center shrink-0" style={{ gap: "clamp(0.4rem, 1vw, 0.6rem)" }}>
          <div style={{ width: "clamp(28px, 4vw, 36px)", height: "clamp(28px, 4vw, 36px)", flexShrink: 0 }}>
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
              <rect width="40" height="40" rx="4" fill="#1e1e1e"/>
              <text x="50%" y="58%" dominantBaseline="middle" textAnchor="middle" fill="white" fontSize="22" fontWeight="bold" fontFamily="Arial">Z</text>
            </svg>
          </div>
          <span
            className="font-bold tracking-wide uppercase whitespace-nowrap text-[#1a1a1a]"
            style={{ fontSize: "clamp(0.65rem, 1.1vw, 0.8rem)" }}
          >
            КОНТРАКТ НА <span className="text-[#c0392b]">СВО</span>
          </span>
        </a>

        {/* Desktop Nav — wraps at intermediate widths, hides at <500px */}
        <nav
          className="nav-desktop"
          style={{
            flex: 1,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: "clamp(0.1rem, 0.5vw, 0.5rem)",
          }}
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              className="flex items-center text-[#1a1a1a] hover:text-[#c0392b] transition-colors whitespace-nowrap rounded-md hover:bg-gray-50"
              style={{
                gap: "2px",
                padding: "clamp(0.3rem, 0.8vw, 0.5rem) clamp(0.4rem, 0.8vw, 0.75rem)",
                fontSize: "clamp(0.7rem, 1.1vw, 0.875rem)",
                minHeight: 44,
              }}
            >
              {item.label}
              {item.hasDropdown && <ChevronDown size={12} className="mt-px opacity-60" />}
            </button>
          ))}
        </nav>

        {/* Right side — desktop only */}
        <div
          className="nav-desktop"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "clamp(0.4rem, 1vw, 0.75rem)",
            flexShrink: 0,
          }}
        >
          <a
            href="tel:+78001234567"
            className="font-medium text-[#1a1a1a] hover:text-[#c0392b] transition-colors whitespace-nowrap flex items-center"
            style={{ fontSize: "clamp(0.7rem, 1.1vw, 0.875rem)", minHeight: 44 }}
          >
            8 800 123-45-67
          </a>
          <button
            className="rounded-lg overflow-hidden border border-gray-200 hover:opacity-90 transition-opacity shrink-0"
            aria-label="Куратор"
            style={{ width: "clamp(28px, 3vw, 36px)", height: "clamp(28px, 3vw, 36px)" }}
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
            className="flex items-center bg-[#c0392b] hover:bg-[#a93226] text-white font-semibold transition-colors whitespace-nowrap"
            style={{
              gap: "clamp(0.25rem, 0.5vw, 0.4rem)",
              padding: "clamp(0.35rem, 0.8vw, 0.5rem) clamp(0.6rem, 1.5vw, 1rem)",
              fontSize: "clamp(0.7rem, 1.1vw, 0.875rem)",
              borderRadius: "0.5rem",
              minHeight: 44,
            }}
          >
            <Send size={13} />
            Написать
          </a>
        </div>

        {/* Burger + Написать — only at <500px */}
        <div className="nav-mobile" style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginLeft: "auto" }}>
          <a
            href="https://t.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 bg-[#c0392b] hover:bg-[#a93226] text-white font-semibold transition-colors"
            style={{
              padding: "0.4rem 0.75rem",
              fontSize: "0.8rem",
              borderRadius: "0.5rem",
              minHeight: 44,
            }}
          >
            <Send size={13} />
            Написать
          </a>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
            className="flex items-center justify-center rounded-lg border border-gray-200 text-[#1a1a1a] hover:bg-gray-50 transition-colors"
            style={{ width: 44, height: 44 }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="nav-mobile-drawer bg-white border-t border-gray-100 px-4 pb-4">
          <nav className="flex flex-col gap-1 pt-2">
            {navItems.map((item) => (
              <button
                key={item.label}
                className="flex items-center justify-between w-full px-3 py-3 text-sm text-[#1a1a1a] hover:text-[#c0392b] hover:bg-gray-50 rounded-md transition-colors text-left"
                style={{ minHeight: 44 }}
              >
                {item.label}
                {item.hasDropdown && <ChevronDown size={14} className="opacity-60" />}
              </button>
            ))}
          </nav>
          <div className="mt-3 pt-3 border-t border-gray-100">
            <a
              href="tel:+78001234567"
              className="flex items-center px-3 py-3 text-sm font-medium text-[#1a1a1a] hover:text-[#c0392b] transition-colors"
              style={{ minHeight: 44 }}
            >
              8 800 123-45-67
            </a>
          </div>
        </div>
      )}

      <style>{`
        /* Desktop: show nav links, hide burger */
        .nav-desktop { display: flex; }
        .nav-mobile  { display: none; }
        /* Mobile (≤500px): hide nav links, show burger */
        @media (max-width: 500px) {
          .nav-desktop { display: none !important; }
          .nav-mobile  { display: flex !important; }
        }
      `}</style>
    </header>
  )
}
