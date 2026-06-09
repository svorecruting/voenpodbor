"use client"

import { useSiteContent } from "@/lib/content-context"

export function EquipmentBlock() {
  const { content } = useSiteContent()
  const eq = content.equipment

  const half = Math.ceil(eq.items.length / 2)
  const itemsLeft = eq.items.slice(0, half)
  const itemsRight = eq.items.slice(half)

  return (
    <section
      style={{
        paddingLeft: "clamp(0.75rem, 3vw, 4rem)",
        paddingRight: "clamp(0.75rem, 3vw, 4rem)",
        paddingTop: "clamp(1rem, 3vw, 2.5rem)",
        paddingBottom: "clamp(1rem, 3vw, 2.5rem)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div
          className="relative rounded-2xl overflow-hidden"
          style={{ backgroundColor: "#1e1e1e" }}
        >
          {/* Backpack image */}
          <img
            src="/backpack.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-y-0 right-0 h-full pointer-events-none"
            style={{ width: "auto", objectFit: "cover", objectPosition: "center" }}
          />
          {/* Gradient overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to right, rgba(30,30,30,1) 0%, rgba(30,30,30,1) 30%, rgba(30,30,30,0.85) 48%, rgba(30,30,30,0.4) 65%, rgba(30,30,30,0) 78%)",
            }}
          />
          <div className="equipment-inner" style={{ display: "flex", alignItems: "stretch" }}>
            {/* Text content */}
            <div
              style={{
                flex: 1,
                minWidth: 0,
                padding: "clamp(1.25rem, 4vw, 2.5rem)",
                position: "relative",
                zIndex: 1,
              }}
            >
              <h2
                className="text-white capture-heading leading-tight text-balance"
                style={{
                  fontSize: "clamp(1.3rem, 4vw, 2.6rem)", fontFamily: "\'CaptureIt\', sans-serif", fontWeight: 400,
                  marginBottom: "clamp(0.4rem, 1.5vw, 0.75rem)",
                }}
              >
                {eq.heading.includes("экипировку") ? (
                  <>
                    {eq.heading.split("экипировку")[0]}
                    <span style={{ color: "#c0392b" }}>экипировку</span>
                    {eq.heading.split("экипировку")[1]}
                  </>
                ) : eq.heading}
              </h2>

              <div
                style={{
                  width: "clamp(40px, 6vw, 80px)",
                  height: "3px",
                  backgroundColor: "#c0392b",
                  borderRadius: "2px",
                  marginBottom: "clamp(1rem, 2.5vw, 1.5rem)",
                }}
              />

              {/* Two-column list */}
              <div
                className="equipment-list-grid"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr",
                  gap: "clamp(0.5rem, 2vw, 0.75rem)",
                }}
              >
                <ul style={{ display: "flex", flexDirection: "column", gap: "0.375rem", margin: 0, padding: 0, listStyle: "none" }}>
                  {itemsLeft.map((item) => (
                    <li key={item} className="leading-relaxed" style={{ color: "#d0d0d0", fontSize: "clamp(0.75rem, 2vw, 0.875rem)" }}>
                      {item}
                    </li>
                  ))}
                </ul>
                <ul style={{ display: "flex", flexDirection: "column", gap: "0.375rem", margin: 0, padding: 0, listStyle: "none" }}>
                  {itemsRight.map((item) => (
                    <li key={item} className="leading-relaxed" style={{ color: "#d0d0d0", fontSize: "clamp(0.75rem, 2vw, 0.875rem)" }}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 500px) {
          .equipment-list-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </section>
  )
}
