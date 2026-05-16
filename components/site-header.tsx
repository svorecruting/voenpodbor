"use client"

import Image from "next/image"
import { useState } from "react"
import { ChevronDown, Menu, X } from "lucide-react"

const navItems = [
  { label: "Вакансии", hasDropdown: true },
  { label: "Выплаты", hasDropdown: false },
  { label: "Условия", hasDropdown: false },
  { label: "Регионы", hasDropdown: true },
  { label: "Информация", hasDropdown: true },
  { label: "О компании", hasDropdown: true },
]

const telegramSvg = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.244-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
  </svg>
)

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">

      {/* ── TOP BAR — desktop only ── */}
      <div className="desktop-topbar" style={{
        backgroundColor: "#1a1a1a",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 clamp(0.75rem, 2vw, 1.5rem)",
        height: 30,
        maxWidth: "100%",
      }}>
        <span style={{ color: "#fff", fontSize: "0.7rem", fontWeight: 500, letterSpacing: "0.02em" }}>
          По всей России
        </span>
        <a
          href="tel:+78001234567"
          style={{ color: "#fff", fontSize: "0.7rem", fontWeight: 600, textDecoration: "none", letterSpacing: "0.02em" }}
        >
          8 800 123-45-67
        </a>
      </div>

      {/* ── TOP BAR — mobile only ── */}
      <div className="mobile-topbar" style={{
        backgroundColor: "#1a1a1a",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 1rem",
        height: 30,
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

        {/* Desktop right — messenger buttons only, no phone */}
        <div
          className="nav-desktop"
          style={{
            alignItems: "center",
            gap: "clamp(0.4rem, 0.8vw, 0.6rem)",
            flexShrink: 0,
          }}
        >
          {/* Telegram — rectangular with label */}
          <a
            href="https://t.me/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Написать в Telegram"
            className="flex items-center hover:opacity-80 transition-opacity"
            style={{
              gap: "0.4rem",
              padding: "0.35rem 0.75rem",
              borderRadius: 8,
              border: "1.5px solid #c0392b",
              backgroundColor: "transparent",
              color: "#c0392b",
              fontSize: "clamp(0.7rem, 1vw, 0.82rem)",
              fontWeight: 600,
              whiteSpace: "nowrap",
              minHeight: 36,
            }}
          >
            {telegramSvg}
            Telegram
          </a>

          {/* MAX — square icon button */}
          <a
            href="https://max.ru/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Написать в MAX"
            className="flex items-center justify-center hover:opacity-80 transition-opacity"
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              border: "1.5px solid #c0392b",
              backgroundColor: "transparent",
              flexShrink: 0,
            }}
          >
            <img
              src="/icons/max-icon.png"
              alt="MAX"
              width={18}
              height={18}
              style={{
                filter: "brightness(0) saturate(100%) invert(18%) sepia(85%) saturate(1200%) hue-rotate(345deg) brightness(90%) contrast(110%)",
              }}
            />
          </a>
        </div>

        {/* Mobile main row — messenger buttons + burger */}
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
          {/* MAX */}
          <a
            href="https://max.ru/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Написать в MAX"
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
            <img
              src="/icons/max-icon.png"
              alt=""
              width={18}
              height={18}
              style={{
                filter: "brightness(0) saturate(100%) invert(18%) sepia(85%) saturate(1200%) hue-rotate(345deg) brightness(90%) contrast(110%)",
              }}
            />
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
        .desktop-topbar { display: flex !important; }
        .mobile-topbar  { display: none !important; }
        .nav-desktop    { display: flex !important; }
        .nav-mobile     { display: none !important; }
        .nav-mobile-drawer { display: block; }
        @media (max-width: 500px) {
          .desktop-topbar { display: none !important; }
          .mobile-topbar  { display: flex !important; }
          .nav-desktop    { display: none !important; }
          .nav-mobile     { display: flex !important; }
        }
      `}</style>
    </header>
  )
}
