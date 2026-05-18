"use client"

import { useState } from "react"

const TABS = ["За боевые достижения", "За ранения", "По гибели"] as const
type Tab = (typeof TABS)[number]

const TAB_DATA: Record<Tab, { amount: string; label: string }[]> = {
  "За боевые достижения": [
    { amount: "1 000 000 ₽", label: "Захват вражеского Abrams, Leopard, Challenger" },
    { amount: "1 000 000 ₽", label: "Захват вражеского HIMARS" },
    { amount: "500 000 ₽",   label: "Уничтожение вражеского Abrams Leopard Challenger + премия российского бизнеса до 5 000 000" },
    { amount: "300 000 ₽", label: "Уничтожение вражеского HIMARS, «Точки-У», самолета" },
    { amount: "200 000 ₽", label: "Уничтожение вражеского вертолета" },
    { amount: "100 000 ₽", label: "Уничтожение вражеского танка" },
    { amount: "50 000 ₽",  label: "За каждый километр продвижения при участии в наступательных операциях" },
    { amount: "50 000 ₽",  label: "Уничтожение вражеской: бронированной машины, самоходной артиллерийской или зенитной ракетной установок, реактивной системы залпового огня, беспилотников и тактических ракет, реактивных снарядов систем залпового огня «Ольха», «Смерч», «Ураган» или HIMARS." },
    { amount: "3 481 ₽",   label: "Для контрактников со статусом ветерана боевых действий" },
    { amount: "до 1391 ₽",  label: "За каждые сутки участия в специальной военной операции (по воинской должности)" },
  ],
  "За ранения": [
    { amount: "3 000 000 ₽",  label: "Единовременная выплата в случае ранения" },
    { amount: "3 131 729 ₽",  label: "Единовременная выплата при увольнении вследствие военной травмы" },
    { amount: "2 579 672 ₽",  label: "Выплата при получении инвалидности первой группы" },
    { amount: "1 719 782 ₽",  label: "Выплата при получении инвалидности второй группы" },
    { amount: "859 891 ₽",    label: "Выплата при получении инвалидности третьей группы" },
    { amount: "345 956 ₽",    label: "Пособие при получении тяжёлого увечья на службе (ранение, травма, контузия)" },
    { amount: "100 000 ₽",    label: "При иных увечьях" },
    { amount: "14 000 ₽",     label: "Ежемесячная компенсация инвалиду первой группы" },
    { amount: "85 989 ₽",     label: "Пособие при получении лёгкого увечья на службе (ранение, травма, контузия)" },
  ],
  "По гибели": [
    { amount: "5 160 500 ₽", label: "Единовременная выплата в случае гибели военнослужащего" },
    { amount: "4 970 600 ₽", label: "Страховая выплата в случае гибели военнослужащего" },
    { amount: "3 130 700 ₽", label: "Единовременное пособие в случае гибели военнослужащего" },
  ],
}

export function PaymentsTabsBlock() {
  const [activeTab, setActiveTab] = useState<Tab>("За боевые достижения")
  const items = TAB_DATA[activeTab]

  return (
    <section
      style={{
        backgroundColor: "#f0f2f5",
        padding: "clamp(2rem, 4vw, 3.5rem) 0",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 clamp(1rem, 4vw, 2rem)",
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
          {TABS.map((tab) => {
            const isActive = tab === activeTab
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  background: "none",
                  border: "none",
                  borderBottom: isActive
                    ? "2px solid #c0392b"
                    : "2px solid #1a1a1a",
                  padding: "0 0 clamp(0.75rem, 1.5vw, 1rem) 0",
                  fontSize: "clamp(0.8125rem, 1.2vw, 1rem)",
                  fontFamily: "var(--font-sans)",
                  fontWeight: 400,
                  color: isActive ? "#c0392b" : "var(--color-foreground)",
                  cursor: "pointer",
                  textAlign: "center",
                  transition: "color 0.2s",
                }}
              >
                {tab}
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
