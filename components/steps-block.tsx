export function StepsBlock() {
  const lightSteps = [
    {
      num: "01",
      icon: (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#1e1e1e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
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
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#1e1e1e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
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
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#1e1e1e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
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
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#1e1e1e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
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
    <section className="py-16" style={{ background: "#f0f2f5" }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <h2 className="text-3xl font-bold mb-3" style={{ color: "#1e1e1e" }}>
          <span style={{ color: "#c0392b" }}>Этапы</span>{" "}
          заключения контракта
        </h2>
        <p className="text-sm mb-10" style={{ color: "#666" }}>
          В среднем весь процесс оформления в пункте отбора занимает 1–2 дня
        </p>

        {/* Grid: left 2-col 2-row + right 1 tall dark card */}
        <div className="grid gap-4" style={{ gridTemplateColumns: "1fr 1fr 1fr" }}>
          {/* Steps 01–04: 2×2 within the left 2 columns */}
          <div
            className="grid gap-4"
            style={{ gridColumn: "1 / 3", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr" }}
          >
            {lightSteps.map((step) => (
              <div
                key={step.num}
                className="rounded-2xl p-6 flex flex-col"
                style={{ background: "#fff", minHeight: 220 }}
              >
                <div className="flex items-start justify-between mb-4">
                  {step.icon}
                  <span className="text-2xl font-bold" style={{ color: "#c0392b" }}>
                    {step.num}
                  </span>
                </div>
                <p className="font-bold text-base mb-2" style={{ color: "#c0392b" }}>
                  {step.title}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "#555" }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Step 05: tall dark card spanning both rows */}
          <div
            className="rounded-2xl flex flex-col overflow-hidden relative"
            style={{
              background: "#1e1e1e",
              gridColumn: "3 / 4",
              gridRow: "1 / 3",
            }}
          >
            {/* Top content */}
            <div className="p-6 flex flex-col flex-1 z-10 relative">
              <div className="flex items-start justify-between mb-4">
                {/* Target/crosshair icon */}
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="18" cy="18" r="10"/>
                  <circle cx="18" cy="18" r="4"/>
                  <line x1="18" y1="4" x2="18" y2="8"/>
                  <line x1="18" y1="28" x2="18" y2="32"/>
                  <line x1="4" y1="18" x2="8" y2="18"/>
                  <line x1="28" y1="18" x2="32" y2="18"/>
                </svg>
                <span className="text-2xl font-bold text-white">05</span>
              </div>
              <p className="font-bold text-base text-white mb-2">Начало службы</p>
              <p className="text-sm leading-relaxed" style={{ color: "#ccc" }}>
                После завершения оформления вы получите экипировку, пройдете обучение и отправитесь к месту службы. Мы окажем вам полную поддержку на всех этапах.
              </p>
            </div>

            {/* Soldier image filling bottom */}
            <div className="relative flex-1" style={{ minHeight: 260 }}>
              {/* Spark particles SVG overlay */}
              <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 300 260"
                preserveAspectRatio="xMidYMid slice"
                style={{ opacity: 0.6 }}
              >
                {[
                  [40, 60, 3], [80, 30, 2], [130, 50, 2.5], [200, 20, 2],
                  [250, 60, 3], [30, 130, 2], [270, 100, 2.5], [150, 150, 2],
                  [60, 200, 3], [220, 180, 2], [100, 240, 2.5], [280, 220, 3],
                ].map(([cx, cy, r], i) => (
                  <circle key={i} cx={cx} cy={cy} r={r} fill="#f59e0b" opacity="0.8"/>
                ))}
              </svg>
              {/* Soldier photo */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/soldier.jpg"
                alt="Военнослужащий"
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
