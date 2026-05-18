const items = [
  "Увеличенная пенсия",
  "Ежемесячная денежная выплата",
  "Компенсация расходов на оплату ЖКУ для ветеранов и членам\nих семей",
  "Льготное обеспечение жильем",
  "Внеконкурсное поступление в вузы, колледжи, техникумы и выплата гос. социальной стипендии",
  "Первоочередное право\nна приобретение садовых земельных участков",
]

export function VeteranBenefitsBlock() {
  return (
    <section style={{ backgroundColor: "#ffffff" }}>
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "clamp(2.5rem, 5vw, 4rem) clamp(1rem, 4vw, 2rem)",
          borderTop: "1px solid #e5e7eb",
        }}
      >
        {/* Title */}
        <h2
          style={{
            fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
            fontWeight: 700,
            lineHeight: 1.2,
            marginBottom: "clamp(2rem, 4vw, 3rem)",
            color: "var(--color-foreground)",
          }}
        >
          <span style={{ color: "#c0392b" }}>Ветерану</span> боевых действий
        </h2>

        {/* Grid 2×3 */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "clamp(1.5rem, 3vw, 2.5rem) clamp(2rem, 6vw, 5rem)",
          }}
        >
          {items.map((item, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                gap: "1rem",
                alignItems: "flex-start",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)",
                  fontWeight: 300,
                  color: "var(--color-foreground)",
                  lineHeight: 1.3,
                  flexShrink: 0,
                  marginTop: "0.1em",
                }}
              >
                ✓
              </span>
              <p
                style={{
                  fontSize: "clamp(0.9rem, 1.4vw, 1.0625rem)",
                  lineHeight: 1.55,
                  color: "var(--color-foreground)",
                  margin: 0,
                  whiteSpace: "pre-line",
                }}
              >
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
