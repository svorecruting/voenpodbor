export function SiteFooter() {
  const menu = ["Главная", "Вакансии", "Выплаты", "Регионы", "Полезные статьи", "О компании", "Часто задаваемые вопросы", "Что делать", "Условия"]
  const specializations = ["Оператор БПЛА", "РЭБ", "Водитель", "Артиллерия", "Штурмовик", "Врач", "Разведчик"]
  const cities = ["Москва", "Санкт-Петербург", "Казань", "Самара", "Нижний-Новгород", "Ульяновск", "Уфа"]
  const troops = ["Африканский корпус", "ВДВ", "Морская пехота", "Мотострелковый полк"]

  const ColHeading = ({ label }: { label: string }) => (
    <p className="font-semibold" style={{ color: "#c0392b", fontSize: "clamp(0.8rem, 1.2vw, 1rem)", marginBottom: "0.75rem" }}>
      {label}
    </p>
  )

  const NavLink = ({ label }: { label: string }) => (
    <a href="#" className="text-[#1a1a1a] hover:text-[#c0392b] transition-colors leading-snug" style={{ fontSize: "clamp(0.72rem, 1vw, 0.875rem)" }}>
      {label}
    </a>
  )

  return (
    <footer
      style={{
        backgroundColor: "#f0f2f5",
        paddingLeft: "clamp(0.75rem, 3vw, 4rem)",
        paddingRight: "clamp(0.75rem, 3vw, 4rem)",
        paddingTop: "clamp(2rem, 4vw, 4rem)",
        paddingBottom: "clamp(2rem, 4vw, 4rem)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Fluid grid: logo col + 4 nav cols */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(min(200px, 100%), 1fr) repeat(auto-fit, minmax(min(120px, 100%), 1fr))",
            gap: "clamp(1.5rem, 3vw, 2.5rem)",
            alignItems: "start",
          }}
        >
          {/* Logo + legal */}
          <div style={{ display: "flex", flexDirection: "column", gap: "clamp(0.75rem, 1.5vw, 1.25rem)" }}>
            <div className="flex items-center" style={{ gap: "clamp(0.4rem, 0.8vw, 0.6rem)" }}>
              <svg width="36" height="36" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <rect width="38" height="38" rx="4" fill="#1a1a1a" />
                <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle" fill="white" fontSize="22" fontWeight="bold" fontFamily="Arial">Z</text>
              </svg>
              <span className="font-bold uppercase tracking-wide text-[#1a1a1a]" style={{ fontSize: "clamp(0.65rem, 1vw, 0.875rem)", lineHeight: 1.3 }}>
                КОНТРАКТ НА <span style={{ color: "#c0392b" }}>СВО</span>
              </span>
            </div>

            <nav style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {["Политика конфиденциальности", "Пользовательское соглашение", "Политика в отношении обработки персональных данных оператора сайта", "Отказ от ответственности"].map((link) => (
                <a key={link} href="#" className="text-[#1a1a1a] underline underline-offset-2 hover:text-[#c0392b] transition-colors leading-snug" style={{ fontSize: "clamp(0.65rem, 0.9vw, 0.8125rem)" }}>
                  {link}
                </a>
              ))}
            </nav>

            <p className="text-[#1a1a1a]" style={{ fontSize: "clamp(0.7rem, 1vw, 0.875rem)" }}>ООО &quot;ЦПК&quot;</p>
            <p className="text-[#1a1a1a]" style={{ fontSize: "clamp(0.7rem, 1vw, 0.875rem)" }}>© 2022 – 2026 г.</p>
          </div>

          {/* Меню */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <ColHeading label="Меню" />
            {menu.map((item) => <NavLink key={item} label={item} />)}
          </div>

          {/* Специализации */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <ColHeading label="Специализации" />
            {specializations.map((item) => <NavLink key={item} label={item} />)}
          </div>

          {/* Города */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <ColHeading label="Города" />
            {cities.map((item) => <NavLink key={item} label={item} />)}
          </div>

          {/* Войска */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <ColHeading label="Войска" />
            {troops.map((item) => <NavLink key={item} label={item} />)}
          </div>
        </div>
      </div>
    </footer>
  )
}
