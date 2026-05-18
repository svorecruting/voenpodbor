const items = [
  { num: "1", text: "Первичный осмотр терапевта со сбором анамнеза." },
  { num: "2", text: "Консультации специалистов по установленному списку" },
  { num: "3", text: "Инструментальные, лабораторные исследования" },
  { num: "4", text: "Заключение комиссии" },
]

export function MedicalExamBlock() {
  return (
    <section style={{ backgroundColor: "#ffffff" }}>
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "clamp(2rem, 4vw, 3.5rem) clamp(1rem, 4vw, 2rem)",
        }}
      >
        {/* Heading */}
        <h2
          style={{
            fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
            fontWeight: 700,
            marginBottom: "clamp(1.5rem, 3vw, 2.5rem)",
            lineHeight: 1.2,
          }}
        >
          <span style={{ color: "#c0392b" }}>Медицинское</span>{" "}
          <span style={{ color: "#1a1a1a" }}>обследование</span>
        </h2>

        {/* Grid 2×2 */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "0",
          }}
        >
          {items.map((item, i) => (
            <div
              key={item.num}
              style={{
                position: "relative",
                padding: "clamp(1.5rem, 3vw, 2.5rem) clamp(1rem, 2vw, 2rem)",
                borderTop: i >= 2 ? "1px solid #e5e5e5" : undefined,
                borderRight: i % 2 === 0 ? "1px solid #e5e5e5" : undefined,
                minHeight: "clamp(120px, 15vw, 180px)",
                display: "flex",
                alignItems: "flex-end",
                overflow: "hidden",
              }}
            >
              {/* Large background number */}
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  bottom: "0.25rem",
                  right: "clamp(1rem, 3vw, 2rem)",
                  fontSize: "clamp(6rem, 12vw, 10rem)",
                  fontWeight: 900,
                  color: "#e8e8e8",
                  lineHeight: 1,
                  userSelect: "none",
                  pointerEvents: "none",
                }}
              >
                {item.num}
              </span>

              {/* Text */}
              <p
                style={{
                  position: "relative",
                  zIndex: 1,
                  fontSize: "clamp(0.875rem, 1.2vw, 1rem)",
                  color: "#1a1a1a",
                  lineHeight: 1.5,
                  maxWidth: "70%",
                  margin: 0,
                }}
              >
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .medical-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
