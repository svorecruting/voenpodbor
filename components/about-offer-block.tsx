const offers = [
  {
    title: "Подбор лучшего варианта",
    description: "Подскажем, где выплаты выше и какие условия наиболее выгодны.",
  },
  {
    title: "Полное сопровождение",
    description: "Профессиональные кураторы помогут на каждом этапе — до подписания контракта.",
  },
  {
    title: "Организация поездки",
    description: "Купим билеты, обеспечим проживание и всё необходимое для комфортного прибытия в нужный город.",
  },
]

export function AboutOfferBlock() {
  return (
    <section
      style={{
        maxWidth: 1200,
        margin: "0 auto",
        padding: "0 clamp(1rem, 4vw, 2rem) clamp(3rem, 6vw, 5rem)",
      }}
    >
      {/* Section heading */}
      <h2
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "clamp(1rem, 1.5vw, 1.125rem)",
          fontWeight: 700,
          color: "var(--color-foreground)",
          marginBottom: "clamp(1.25rem, 2.5vw, 2rem)",
          lineHeight: 1.3,
        }}
      >
        Что мы предлагаем
      </h2>

      <div style={{ display: "flex", flexDirection: "column" }}>
        {offers.map((item, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              gap: "clamp(1.25rem, 3vw, 2rem)",
              alignItems: "flex-start",
              padding: "clamp(1.5rem, 3vw, 2.25rem) 0",
              borderTop: "1px solid rgba(0,0,0,0.1)",
            }}
          >
            {/* Circle number */}
            <div
              style={{
                flexShrink: 0,
                width: "clamp(2.25rem, 4vw, 2.75rem)",
                height: "clamp(2.25rem, 4vw, 2.75rem)",
                borderRadius: "50%",
                border: "1px solid rgba(0,0,0,0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-sans)",
                fontSize: "clamp(0.875rem, 1.3vw, 1rem)",
                color: "var(--color-foreground)",
                marginTop: "0.1rem",
              }}
              aria-hidden="true"
            >
              {index + 1}
            </div>

            {/* Text */}
            <div>
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "clamp(0.9375rem, 1.3vw, 1.0625rem)",
                  fontWeight: 400,
                  color: "var(--color-foreground)",
                  marginBottom: "0.5rem",
                  lineHeight: 1.4,
                }}
              >
                {item.title}
              </p>
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "clamp(0.8125rem, 1.1vw, 0.9375rem)",
                  color: "var(--color-foreground)",
                  opacity: 0.6,
                  lineHeight: 1.6,
                  margin: 0,
                }}
              >
                {item.description}
              </p>
            </div>
          </div>
        ))}
        {/* Bottom border */}
        <div style={{ borderTop: "1px solid rgba(0,0,0,0.1)" }} />
      </div>
    </section>
  )
}
