const CONDITIONS = [
  {
    num: "1",
    title: "Контракт на СВО",
    desc: "заключается минимум на 12 месяцев",
  },
  {
    num: "2",
    title: "Встреча прибывающих",
    desc: "на вокзалах и аэропортах",
  },
  {
    num: "3",
    title: "Компенсация",
    desc: "проезда для иногородних",
  },
  {
    num: "4",
    title: "Общежитие",
    desc: "предоставление общежития на период оформления (2–3 дня)",
  },
  {
    num: "5",
    title: "Медкомиссия",
    desc: "оплачивается работодателем",
  },
  {
    num: "6",
    title: "Продовольственное обеспечение",
    desc: "Продовольственное обеспечение",
  },
  {
    num: "7",
    title: "Экипировка",
    desc: "Оснащение современной экипировкой в войсковой части",
  },
  {
    num: "8",
    title: "Профессиональная подготовка",
    desc: "Месяц профессиональной подготовки в войсковой части",
  },
]

export function ContractConditionsBlock() {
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
            fontWeight: 800,
            lineHeight: 1.2,
            marginBottom: "clamp(2rem, 4vw, 3.5rem)",
            maxWidth: 800,
          }}
        >
          <span style={{ color: "#c0392b" }}>Условия</span>{" "}
          предоставляемые добровольцам при заключении контракта на СВО
        </h2>

        {/* Grid 4×2 */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "0",
            borderTop: "1px solid #e5e7eb",
          }}
        >
          {CONDITIONS.map((item, i) => (
            <div
              key={item.num}
              style={{
                position: "relative",
                padding: "clamp(1.25rem, 2.5vw, 2rem) clamp(1rem, 2vw, 1.5rem) clamp(1.5rem, 3vw, 2.5rem)",
                borderBottom: "1px solid #e5e7eb",
                borderRight: (i + 1) % 4 === 0 ? "none" : "1px solid #e5e7eb",
                overflow: "hidden",
                minHeight: 160,
              }}
            >
              {/* Large background number */}
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  bottom: "-0.5rem",
                  right: "0.5rem",
                  fontSize: "clamp(5rem, 9vw, 8rem)",
                  fontWeight: 900,
                  color: "#e5e7eb",
                  lineHeight: 1,
                  userSelect: "none",
                  zIndex: 0,
                }}
              >
                {item.num}
              </span>

              {/* Content */}
              <div style={{ position: "relative", zIndex: 1 }}>
                <p
                  style={{
                    fontWeight: 700,
                    fontSize: "clamp(0.875rem, 1.2vw, 1rem)",
                    marginBottom: "0.5rem",
                    color: "var(--color-foreground)",
                  }}
                >
                  {item.title}
                </p>
                <p
                  style={{
                    fontSize: "clamp(0.8rem, 1.1vw, 0.9375rem)",
                    color: "#4b5563",
                    lineHeight: 1.5,
                  }}
                >
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
