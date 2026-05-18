const items = [
  "Компенсация проезда для иногородних",
  "Бесплатные лекарства\nи медицинские изделия по назначению врача",
  "Обязательное государственное личное страхование",
  "Бесплатная медицинская помощь\nв военно-медицинских организациях",
]

export function FederalBenefitsBlock() {
  return (
    <section style={{ backgroundColor: "#ffffff" }}>
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "clamp(2.5rem, 5vw, 4rem) clamp(1rem, 4vw, 2rem)",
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
          Федеральные <span style={{ color: "#c0392b" }}>льготы</span> для военнослужащих
        </h2>

        {/* Grid 2×2 */}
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
              {/* Checkmark */}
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
              {/* Text */}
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
