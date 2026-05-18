export function SiteFooter() {
  const menu = [
    { label: "Главная",                       href: "/" },
    { label: "Вакансии",                      href: "/vakansii" },
    { label: "Выплаты",                       href: "/viplaty" },
    { label: "Регионы",                       href: "/#regions" },
    { label: "Полезные статьи",               href: "#" },
    { label: "О компании",                    href: "/about" },
    { label: "Часто задаваемые вопросы",      href: "/faq" },
    { label: "Что делать",                    href: "/chto-delat" },
    { label: "Условия",                       href: "/usloviya" },
  ]
  const specializations = [
    { label: "Оператор БПЛА",  href: "/vakansii#vacancy-оператор-бпла" },
    { label: "РЭБ",            href: "/vakansii#vacancy-рэб" },
    { label: "Водитель",       href: "/vakansii#vacancy-водитель-категории-c/d/e" },
    { label: "Артиллерия",     href: "/vakansii#vacancy-артиллерия" },
    { label: "Штурмовик",      href: "/vakansii#vacancy-штурмовики" },
    { label: "Медик",          href: "/vakansii#vacancy-медик" },
    { label: "Разведчик",      href: "/vakansii#vacancy-разведчик" },
  ]
  const citiesList = [
    { label: "Москва",           href: "/region/moskva" },
    { label: "Санкт-Петербург",  href: "/region/sankt-peterburg" },
    { label: "Казань",           href: "/region/kazan" },
    { label: "Самара",           href: "/region/samara" },
    { label: "Нижний Новгород",  href: "/region/nijniy-novgorod" },
    { label: "Ульяновск",        href: "/region/ulyanovsk" },
    { label: "Уфа",              href: "/region/ufa" },
  ]
  const troops = [
    { label: "Африканский корпус",  href: "/vakansii#vacancy-африканский-корпус-мо-рф" },
    { label: "ВДВ",                 href: "/vakansii#vacancy-вдв" },
    { label: "Морская пехота",      href: "/vakansii#vacancy-морская-пехота" },
    { label: "Мотострелковый полк", href: "/vakansii#vacancy-мотострелковые-войска" },
  ]

  const ColHeading = ({ label }: { label: string }) => (
    <p className="font-semibold" style={{ color: "#c0392b", fontSize: "clamp(0.8rem, 2.5vw, 1rem)", marginBottom: "0.5rem" }}>
      {label}
    </p>
  )

  const NavLink = ({ label, href = "#" }: { label: string; href?: string }) => (
    <a href={href} className="text-[#1a1a1a] hover:text-[#c0392b] transition-colors leading-snug" style={{ fontSize: "clamp(0.72rem, 2vw, 0.875rem)", textDecoration: "none" }}>
      {label}
    </a>
  )

  return (
    <footer
      style={{
        backgroundColor: "#f0f2f5",
        paddingLeft: "clamp(0.75rem, 3vw, 4rem)",
        paddingRight: "clamp(0.75rem, 3vw, 4rem)",
        paddingTop: "clamp(1.5rem, 4vw, 4rem)",
        paddingBottom: "clamp(1.5rem, 4vw, 4rem)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Logo + legal — always full width on mobile */}
        <div style={{ marginBottom: "clamp(1.25rem, 3vw, 2rem)" }}>
          <div className="flex items-center" style={{ gap: "clamp(0.4rem, 1vw, 0.6rem)", marginBottom: "clamp(0.75rem, 2vw, 1.25rem)" }}>
            <svg width="34" height="34" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect width="38" height="38" rx="4" fill="#1a1a1a" />
              <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle" fill="white" fontSize="22" fontWeight="bold" fontFamily="Arial">Z</text>
            </svg>
            <span className="font-bold uppercase tracking-wide text-[#1a1a1a]" style={{ fontSize: "clamp(0.65rem, 2vw, 0.875rem)", lineHeight: 1.3 }}>
              КОНТРАКТ НА <span style={{ color: "#c0392b" }}>СВО</span>
            </span>
          </div>

          <nav className="footer-legal" style={{ display: "flex", flexDirection: "column", gap: "0.4rem", marginBottom: "clamp(0.5rem, 1.5vw, 1rem)" }}>
            {["Политика конфиденциальности", "Пользовательское соглашение", "Политика в отношении обработки персональных данных", "Отказ от ответственности"].map((link) => (
              <a key={link} href="#" className="text-[#1a1a1a] underline underline-offset-2 hover:text-[#c0392b] transition-colors leading-snug" style={{ fontSize: "clamp(0.65rem, 1.8vw, 0.8125rem)" }}>
                {link}
              </a>
            ))}
          </nav>

          <p className="text-[#1a1a1a]" style={{ fontSize: "clamp(0.7rem, 1.8vw, 0.875rem)" }}>ООО &quot;ЦПК&quot; &nbsp;·&nbsp; © 2022 – 2026 г.</p>
        </div>

        {/* Nav columns — 2-col grid on mobile, auto-fit on wider */}
        <div
          className="footer-nav-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "clamp(1rem, 3vw, 2.5rem)",
            alignItems: "start",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
            <ColHeading label="Меню" />
            {menu.map((item) => <NavLink key={item.label} label={item.label} href={item.href} />)}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
            <ColHeading label="Специализации" />
            {specializations.map((item) => <NavLink key={item.label} label={item.label} href={item.href} />)}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
            <ColHeading label="Города" />
            {citiesList.map((item) => <NavLink key={item.label} label={item.label} href={item.href} />)}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
            <ColHeading label="Войска" />
            {troops.map((item) => <NavLink key={item.label} label={item.label} href={item.href} />)}
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 640px) {
          .footer-nav-grid { grid-template-columns: repeat(4, 1fr) !important; }
        }
      `}</style>
    </footer>
  )
}
