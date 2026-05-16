"use client"

import Image from "next/image"
import { useState } from "react"
import { ChevronDown, Send, Menu, X, Phone } from "lucide-react"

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
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">

      {/* ── TOP BAR (mobile only) ── */}
      <div className="mobile-topbar" style={{
        backgroundColor: "#1a1a1a",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 1rem",
        height: 32,
      }}>
        <span style={{ color: "#fff", fontSize: "0.68rem", fontWeight: 500, letterSpacing: "0.01em" }}>
          По всей России
        </span>
        <a
          href="tel:+78001234567"
          style={{ color: "#fff", fontSize: "0.68rem", fontWeight: 600, textDecoration: "none", letterSpacing: "0.01em" }}
        >
          8 800 123-45-67
        </a>
      </div>

      {/* ── MAIN HEADER ROW ── */}
      <div
        style={{
          width: "100%",
          maxWidth: 1280,
          margin: "0 auto",
          paddingLeft: "clamp(0.75rem, 2vw, 1.5rem)",
          paddingRight: "clamp(0.75rem, 2vw, 1.5rem)",
          display: "flex",
          alignItems: "center",
          gap: "clamp(0.5rem, 2vw, 1.5rem)",
          height: "clamp(3rem, 7vw, 3.75rem)",
          borderBottom: "1px solid #f0f0f0",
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

        {/* Desktop Nav */}
        <nav
          className="nav-desktop"
          style={{
            flex: 1,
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

        {/* Mobile main row — logo already shown above, here: messenger buttons + burger */}
        <div className="nav-mobile" style={{ alignItems: "center", gap: "0.5rem", marginLeft: "auto" }}>
          {/* Telegram */}
          <a
            href="https://t.me/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Написать в Telegram"
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              backgroundColor: "transparent",
              border: "1.5px solid #c0392b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#c0392b">
              <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.244-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
            </svg>
          </a>
          {/* WhatsApp */}
          <a
            href="https://wa.me/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Написать в WhatsApp"
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              backgroundColor: "transparent",
              border: "1.5px solid #c0392b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#c0392b">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
            </svg>
          </a>
          {/* Burger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              border: "1px solid #e5e7eb",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "white",
              flexShrink: 0,
            }}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="nav-mobile-drawer bg-white border-t border-gray-100 pb-4" style={{ paddingLeft: "1rem", paddingRight: "1rem" }}>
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
        </div>
      )}

      <style>{`
        .nav-desktop { display: flex !important; }
        .nav-mobile  { display: none !important; }
        .mobile-topbar { display: none !important; }
        .nav-mobile-drawer { display: block; }
        @media (max-width: 500px) {
          .nav-desktop    { display: none !important; }
          .nav-mobile     { display: flex !important; }
          .mobile-topbar  { display: flex !important; }
        }
      `}</style>
    </header>
  )
}
