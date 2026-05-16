export function RequirementsBlock() {
  const cards = [
    {
      num: "01",
      icon: (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#555" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="13" cy="12" r="4.5"/><circle cx="23" cy="12" r="4.5"/>
          <path d="M2 30c0-5 4-9 11-9"/><path d="M34 30c0-5-4-9-11-9"/>
          <path d="M13 21c0-5 10-5 10 0"/>
        </svg>
      ),
      title: "Возраст:",
      desc: "От 18 до 55 лет. Образование не ниже 9 классов. Предпочтение — тем, кто служил или имеет подготовку",
      link: null,
    },
    {
      num: "02",
      icon: (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#555" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="6" y="4" width="24" height="28" rx="2"/><path d="M12 14h12M12 20h8"/>
          <circle cx="18" cy="9" r="2.5"/>
        </svg>
      ),
      title: "Гражданство:",
      desc: "Россия, а также иностранные граждане",
      link: null,
    },
    {
      num: "03",
      icon: (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#555" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 4L6 9v10c0 7 5 12 12 14 7-2 12-7 12-14V9L18 4z"/>
          <path d="M12 18l4 4 8-8"/>
        </svg>
      ),
      title: "Отсутствие судимости по статьям :",
      desc: "134 , ч. 1 ст. 205.2, ч. 1–2 ст. 220, ч. 1 ст. 221, ч. 1 ст. 280, ст. 281–281.3 УК РФ",
      link: null,
    },
    {
      num: "04",
      icon: (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#555" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 31s-13-8-13-17a8 8 0 0116 0 8 8 0 0116 0c0 9-13 17-13 17z"/>
          <path d="M18 14v8M14 18h8"/>
        </svg>
      ),
      title: "Категория здоровья:",
      desc: "А, Б, В, отсутствие заболеваний ВИЧ и других хронических недугов",
      link: "смотреть список болезней",
    },
  ]

  return (
    <section style={{ background: "#f0f2f5", paddingTop: "clamp(2rem,4vw,4rem)", paddingBottom: "clamp(2rem,4vw,4rem)" }}>
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          paddingLeft: "clamp(0.75rem,3vw,4rem)",
          paddingRight: "clamp(0.75rem,3vw,4rem)",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "clamp(1.5rem, 4vw, 3rem)",
            alignItems: "start",
          }}
        >
          {/* Left column — fluid width, min 260px */}
          <div style={{ flex: "1 1 clamp(220px, 30%, 340px)", minWidth: "220px" }}>
            <h2
              className="font-bold leading-tight text-balance"
              style={{
                fontSize: "clamp(1.3rem, 3vw, 2.25rem)",
                marginBottom: "clamp(1rem, 2vw, 2rem)",
              }}
            >
              <span style={{ color: "#c0392b" }}>Требования и условия</span>{" "}
              <span style={{ color: "#111" }}>для службы по контракту</span>
            </h2>

            <div style={{ display: "flex", alignItems: "start", gap: "0.75rem", marginBottom: "clamp(1rem, 2vw, 2rem)" }}>
              <div className="relative flex-shrink-0">
                <img
                  src="/advisor.jpg"
                  alt="Громов Сергей"
                  style={{
                    width: "clamp(40px, 6vw, 56px)",
                    height: "clamp(40px, 6vw, 56px)",
                    borderRadius: "50%",
                    objectFit: "cover",
                  }}
                />
                <span
                  className="absolute border-2 border-white rounded-full"
                  style={{ width: 12, height: 12, background: "#22c55e", bottom: 2, right: 2 }}
                />
              </div>
              <p style={{ fontSize: "clamp(0.78rem, 1.1vw, 0.875rem)", color: "#444", lineHeight: 1.6 }}>
                Оставьте заявку для консультации по состоянию вашей годности к контрактной службе
              </p>
            </div>

            <button
              className="w-full text-white font-bold uppercase tracking-widest rounded-lg hover:opacity-90 transition-opacity"
              style={{
                background: "#b03025",
                padding: "clamp(0.65rem, 1.5vw, 1.25rem)",
                fontSize: "clamp(0.7rem, 1vw, 0.875rem)",
                letterSpacing: "0.12em",
                minHeight: 44,
              }}
            >
              Задать вопрос
            </button>
          </div>

          {/* Right 2×2 grid */}
          <div
            style={{
              flex: "2 1 clamp(280px, 50%, 800px)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))",
              gap: "clamp(0.75rem, 1.5vw, 1rem)",
            }}
          >
            {cards.map((card) => (
              <div
                key={card.num}
                className="rounded-2xl relative"
                style={{ background: "#e8eaed", padding: "clamp(1rem, 2vw, 1.25rem)" }}
              >
                <div style={{ marginBottom: "clamp(1rem, 2vw, 2rem)", opacity: 0.7 }}>{card.icon}</div>
                <span
                  className="absolute text-white font-bold rounded-full"
                  style={{
                    background: "#c0392b",
                    top: "clamp(0.75rem, 1.5vw, 1.25rem)",
                    right: "clamp(0.75rem, 1.5vw, 1.25rem)",
                    fontSize: "clamp(0.65rem, 0.9vw, 0.75rem)",
                    padding: "0.2rem 0.6rem",
                  }}
                >
                  {card.num}
                </span>
                <p className="font-bold mb-1" style={{ color: "#111", fontSize: "clamp(0.78rem, 1.1vw, 0.875rem)" }}>{card.title}</p>
                <p className="leading-relaxed" style={{ color: "#444", fontSize: "clamp(0.72rem, 1vw, 0.875rem)" }}>{card.desc}</p>
                {card.link && (
                  <a href="#" className="underline inline-block mt-1" style={{ color: "#111", fontSize: "clamp(0.72rem, 1vw, 0.875rem)" }}>
                    {card.link}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
