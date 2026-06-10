"use client"

import { useState } from "react"
import { useSiteContent } from "@/lib/content-context"

export function PaymentsTabsBlock() {
  const { content } = useSiteContent()
  const TABS = content.paymentsTabs.tabs
  const [activeIndex, setActiveIndex] = useState(0)
  const items = TABS[activeIndex]?.items ?? []

  return (
    <section
      style={{
        backgroundColor: "#f0f2f5",
        padding: "clamp(2rem, 4vw, 3.5rem) 0",
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 clamp(0.75rem, 3vw, 4rem)",
        }}
      >
        {/* Tabs */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            marginBottom: "clamp(2rem, 4vw, 3rem)",
          }}
        >
          {TABS.map((tab, idx) => {
            const isActive = idx === activeIndex
            return (
              <button
                key={tab.title}
                onClick={() => setActiveIndex(idx)}
                style={{
                  background: "none",
                  border: "none",
                  borderBottom: isActive
                    ? "2px solid #4d675a"
                    : "2px solid #1a1a1a",
                  padding: "0 0 clamp(0.75rem, 1.5vw, 1rem) 0",
                  fontSize: "clamp(0.8125rem, 1.2vw, 1rem)",
                  fontFamily: "var(--font-sans)",
                  fontWeight: 400,
                  color: isActive ? "#4d675a" : "var(--color-foreground)",
                  cursor: "pointer",
                  textAlign: "center",
                  transition: "color 0.2s",
                }}
              >
                {tab.title}
              </button>
            )
          })}
        </div>

        {/* Items grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "clamp(1.5rem, 3vw, 2.5rem) clamp(1.5rem, 3vw, 3rem)",
          }}
          className="payments-tabs-grid"
        >
          {items.map((item, i) => (
            <div key={i}>
              <div
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "clamp(1.5rem, 2.5vw, 2.25rem)",
                  fontWeight: 700,
                  color: "var(--color-foreground)",
                  marginBottom: "0.5rem",
                  lineHeight: 1.15,
                }}
              >
                {item.amount}
              </div>
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "clamp(0.8125rem, 1vw, 0.9375rem)",
                  lineHeight: 1.5,
                  color: "var(--color-foreground)",
                  opacity: 0.7,
                  margin: 0,
                }}
              >
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .payments-tabs-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (min-width: 641px) and (max-width: 900px) {
          .payments-tabs-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </section>
  )
}
