export function StepsBlock() {
  const lightSteps = [
    {
      num: "01",
      icon: (
        <svg width="28" height="28" viewBox="0 0 36 36" fill="none" stroke="#1e1e1e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="8" y="4" width="20" height="28" rx="2"/>
          <path d="M13 10h10M13 15h10M13 20h6"/>
          <path d="M22 26l2 2 4-4"/>
        </svg>
      ),
      title: "Оставьте заявку",
      desc: "Обратитесь к нам заранее, чтобы начать процесс оформления и получить актуальную информацию о возможностях службы по контракту.",
    },
    {
      num: "02",
      icon: (
        <svg width="28" height="28" viewBox="0 0 36 36" fill="none" stroke="#1e1e1e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 8a2 2 0 012-2h20a2 2 0 012 2v14a2 2 0 01-2 2H22l-4 4-4-4H8a2 2 0 01-2-2V8z"/>
          <path d="M12 14h12M12 18h8"/>
        </svg>
      ),
      title: "Консультация",
      desc: "Получите профессиональную консультацию от куратора. Он ответит на ваши вопросы, поможет разобраться в условиях службы и сопроводит на всех этапах оформления.",
    },
    {
      num: "03",
      icon: (
        <svg width="28" height="28" viewBox="0 0 36 36" fill="none" stroke="#1e1e1e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="10" y="6" width="16" height="22" rx="2"/>
          <path d="M14 6V4M22 6V4"/>
          <path d="M10 13h16"/>
          <circle cx="18" cy="22" r="3"/>
        </svg>
      ),
      title: "Подготовка и выезд",
      desc: "Выберите удобную дату выезда. Мы организуем для вас билеты, встречу на месте, а также обеспечим проживание и питание за наш счет.",
    },
    {
      num: "04",
      icon: (
        <svg width="28" height="28" viewBox="0 0 36 36" fill="none" stroke="#1e1e1e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="6" y="6" width="24" height="24" rx="2"/>
          <path d="M11 18l5 5 9-9"/>
          <path d="M11 12h8"/>
        </svg>
      ),
      title: "Оформление и подписание контракта",
      desc: "В течение 1–2 дней мы поможем вам оформить все документы и заключить контракт с Минобороны. Вы получите доступ ко всем выплатам и льготам.",
    },
  ]

  return (
    <section style={{ background: "#f0f2f5", paddingTop: "clamp(1.5rem,4vw,4rem)", paddingBottom: "clamp(1.5rem,4vw,4rem)" }}>
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          paddingLeft: "clamp(0.75rem,3vw,4rem)",
          paddingRight: "clamp(0.75rem,3vw,4rem)",
        }}
      >
        <h2
          className="font-bold text-balance"
          style={{ color: "#1e1e1e", fontSize: "clamp(1.2rem, 4vw, 2rem)", marginBottom: "0.4rem" }}
        >
          <span style={{ color: "#c0392b" }}>Этапы</span>{" "}
          заключения контракта
        </h2>
        <p style={{ color: "#666", fontSize: "clamp(0.75rem, 2.5vw, 0.875rem)", marginBottom: "clamp(1rem,3vw,2.5rem)" }}>
          В среднем весь процесс оформления в пункте отбора занимает 1–2 дня
        </p>

        {/* 1 col → 2 cols → 4+1 cols */}
        <div
          className="steps-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "clamp(0.5rem, 2vw, 1rem)",
          }}
        >
          {lightSteps.map((step) => (
            <div
              key={step.num}
              className="rounded-2xl flex flex-col"
              style={{
                background: "#fff",
                padding: "clamp(1rem, 3vw, 1.5rem)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "clamp(0.75rem,2vw,1rem)" }}>
                {step.icon}
                <span className="font-bold" style={{ color: "#c0392b", fontSize: "clamp(1rem, 3vw, 1.5rem)" }}>{step.num}</span>
              </div>
              <p className="font-bold" style={{ color: "#c0392b", fontSize: "clamp(0.82rem, 2.5vw, 0.9375rem)", marginBottom: "0.375rem" }}>
                {step.title}
              </p>
              <p className="leading-relaxed" style={{ color: "#555", fontSize: "clamp(0.75rem, 2vw, 0.875rem)" }}>
                {step.desc}
              </p>
            </div>
          ))}

          {/* Dark card — step 05 with soldier as background */}
          <div
            className="rounded-2xl overflow-hidden relative steps-dark-card"
            style={{
              background: "#1e1e1e",
              backgroundImage: "url(/soldier.jpg)",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center top",
              backgroundSize: "cover",
              minHeight: "clamp(220px, 50vw, 400px)",
            }}
          >
            {/* Gradient overlay — dark at bottom where text sits, fades up */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to top, rgba(30,30,30,1) 0%, rgba(30,30,30,1) 35%, rgba(30,30,30,0.7) 60%, rgba(30,30,30,0.2) 80%, rgba(30,30,30,0) 100%)",
              }}
            />
            <div
              className="absolute bottom-0 left-0 right-0"
              style={{ padding: "clamp(1rem,3vw,1.5rem)", zIndex: 10 }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "clamp(0.5rem,1.5vw,0.75rem)" }}>
                <svg width="28" height="28" viewBox="0 0 36 36" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="18" cy="18" r="10"/><circle cx="18" cy="18" r="4"/>
                  <line x1="18" y1="4" x2="18" y2="8"/><line x1="18" y1="28" x2="18" y2="32"/>
                  <line x1="4" y1="18" x2="8" y2="18"/><line x1="28" y1="18" x2="32" y2="18"/>
                </svg>
                <span className="text-white font-bold" style={{ fontSize: "clamp(1rem, 3vw, 1.5rem)" }}>05</span>
              </div>
              <p className="text-white font-bold" style={{ fontSize: "clamp(0.82rem, 2.5vw, 0.9375rem)", marginBottom: "0.375rem" }}>Начало службы</p>
              <p className="leading-relaxed" style={{ color: "#ccc", fontSize: "clamp(0.75rem, 2vw, 0.875rem)" }}>
                После завершения оформления вы получите экипировку, пройдете обучение и отправитесь к месту службы. Мы окажем вам полную поддержку на всех этапах.
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 480px) {
          .steps-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .steps-dark-card { grid-column: span 2; }
        }
        @media (min-width: 900px) {
          .steps-grid { grid-template-columns: repeat(5, 1fr) !important; }
          .steps-dark-card { grid-column: span 1; }
        }
      `}</style>
    </section>
  )
}
