export function RequirementsBlock() {
  const cards = [
    {
      num: "01",
      icon: (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#555" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="13" cy="12" r="4.5"/>
          <circle cx="23" cy="12" r="4.5"/>
          <path d="M2 30c0-5 4-9 11-9"/>
          <path d="M34 30c0-5-4-9-11-9"/>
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
          <rect x="6" y="4" width="24" height="28" rx="2"/>
          <path d="M12 14h12M12 20h8"/>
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
    <section className="py-16 px-4" style={{ background: "#f0f2f5" }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 items-start">

          {/* Left column */}
          <div className="lg:w-[340px] flex-shrink-0">
            <h2 className="text-4xl font-bold leading-tight mb-8">
              <span style={{ color: "#c0392b" }}>Требования и условия</span>{" "}
              <span style={{ color: "#111" }}>для службы по контракту</span>
            </h2>

            {/* Advisor row */}
            <div className="flex items-start gap-3 mb-8">
              <div className="relative flex-shrink-0">
                <img
                  src="/advisor.jpg"
                  alt="Громов Сергей"
                  className="w-14 h-14 rounded-full object-cover"
                />
                <span
                  className="absolute bottom-0.5 right-0.5 w-3 h-3 rounded-full border-2 border-white"
                  style={{ background: "#22c55e" }}
                />
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "#444" }}>
                Оставьте заявку для консультации по состоянию вашей годности к контрактной службе
              </p>
            </div>

            {/* CTA button */}
            <button
              className="w-full py-5 text-sm font-bold tracking-widest uppercase text-white rounded-lg transition-opacity hover:opacity-90"
              style={{ background: "#b03025", letterSpacing: "0.12em" }}
            >
              Задать вопрос
            </button>
          </div>

          {/* Right 2×2 grid */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cards.map((card) => (
              <div
                key={card.num}
                className="rounded-2xl p-5 relative"
                style={{ background: "#e8eaed" }}
              >
                {/* Icon top-left */}
                <div className="mb-8 opacity-70">{card.icon}</div>

                {/* Red number badge — positioned top-right area, after icon */}
                <span
                  className="absolute top-5 right-5 text-white text-xs font-bold px-3 py-1 rounded-full"
                  style={{ background: "#c0392b" }}
                >
                  {card.num}
                </span>

                {/* Title */}
                <p className="font-bold text-sm mb-1" style={{ color: "#111" }}>
                  {card.title}
                </p>

                {/* Description */}
                <p className="text-sm leading-relaxed" style={{ color: "#444" }}>
                  {card.desc}
                </p>

                {/* Optional link */}
                {card.link && (
                  <a
                    href="#"
                    className="text-sm underline mt-1 inline-block"
                    style={{ color: "#111" }}
                  >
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
