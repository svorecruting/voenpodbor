export function VacanciesBlock() {
  const vacancies = [
    { name: "Артиллерия", label: "выдаем отношение" },
    { name: "Подразделение РЭБ", label: "выдаем отношение" },
    { name: "Африканский корпус", label: "гарантировано" },
    { name: "ВДВ", label: "гарантировано" },
    { name: "Ракетные войска", label: "гарантировано" },
    { name: "Водитель категории С, D, E", label: null },
    { name: "Оператор БПЛА", label: "обучение и отношение" },
    { name: "Морская пехота (810 бригада)", label: "гарантировано" },
    { name: "Мотострелковый полк", label: "гарантировано" },
  ]

  return (
    <section
      style={{ backgroundColor: "#1e1e1e" }}
      className="w-full py-16 px-4"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2 className="text-white text-2xl sm:text-3xl font-bold mb-8 leading-tight">
          <span style={{ color: "#c0392b" }}>Гарантированное</span>{" "}
          поступление в желаемые войска
        </h2>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* Left card */}
          <div className="bg-white rounded-2xl overflow-hidden">
            {/* Soldier image */}
            <div className="w-full h-48 sm:h-64 overflow-hidden">
              <img
                src="/soldier-tank.jpg"
                alt="Военнослужащий"
                className="w-full h-full object-cover object-top"
                style={{ maxWidth: "100%", height: "auto" }}
              />
            </div>
            {/* Text content */}
            <div className="p-6">
              <h3 className="text-[#1e1e1e] text-xl font-bold mb-3 leading-snug">
                Помогаем с поступлением<br />по специализации
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-3">
                Выдаем отношение по части из специализаций и войск, где-то предоставляем гарантию поступления при соблюдении всех необходимых требований, а именно:
              </p>
              <ul className="text-gray-600 text-sm leading-relaxed space-y-1 list-none">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-500 shrink-0" />
                  Наличие здоровья и отсутствия серьезных заболеваний
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-500 shrink-0" />
                  Физическое развитие (в зависимости от войск)
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-500 shrink-0" />
                  Опыт не обязателен, имеется обучение
                </li>
              </ul>
            </div>
          </div>

          {/* Right side */}
          <div className="flex flex-col gap-4">
            {/* Vacancies card */}
            <div className="bg-white rounded-2xl p-6">
              <p className="text-[#1e1e1e] font-bold text-base mb-4">
                Активные вакансии:
              </p>
              <div className="divide-y divide-gray-100">
                {vacancies.map((v, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between py-3"
                  >
                    <span className="text-[#1e1e1e] text-sm">
                      {v.name}
                      {v.label && (
                        <>
                          {" "}
                          <span style={{ color: "#c0392b" }} className="font-medium">
                            ({v.label})
                          </span>
                        </>
                      )}
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0 ml-4">
                      {/* Red diagonal arrow */}
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M2 12L12 2M12 2H4M12 2V10"
                          stroke="#c0392b"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="text-gray-400 text-sm">подробнее</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA button aligned to the right */}
            <div className="flex justify-end">
              <button
                style={{ backgroundColor: "#c0392b" }}
                className="text-white font-semibold text-sm px-8 py-4 rounded-xl hover:opacity-90 transition-opacity w-full sm:w-auto min-h-[44px]"
              >
                Все вакансии на СВО
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
