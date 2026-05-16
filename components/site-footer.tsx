export function SiteFooter() {
  const menu = [
    "Главная",
    "Вакансии",
    "Выплаты",
    "Регионы",
    "Полезные статьи",
    "О компании",
    "Часто задаваемые вопросы",
    "Что делать",
    "Условия",
  ]

  const specializations = [
    "Оператор БПЛА",
    "РЭБ",
    "Водитель",
    "Артиллерия",
    "Штурмовик",
    "Врач",
    "Разведчик",
  ]

  const cities = [
    "Москва",
    "Санкт-Петербург",
    "Казань",
    "Самара",
    "Нижний-Новгород",
    "Ульяновск",
    "Уфа",
  ]

  const troops = [
    "Африканский корпус",
    "ВДВ",
    "Морская пехота",
    "Мотострелковый полк",
  ]

  return (
    <footer className="bg-[#f0f2f5] py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-[260px_1fr_1fr_1fr_1fr] gap-x-10 gap-y-8 items-start">

          {/* Left: logo + legal */}
          <div className="flex flex-col gap-5">
            {/* Logo */}
            <div className="flex items-center gap-2">
              {/* Z icon */}
              <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <rect width="38" height="38" rx="4" fill="#1a1a1a" />
                <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle" fill="white" fontSize="22" fontWeight="bold" fontFamily="Arial">Z</text>
              </svg>
              <span className="font-bold text-base leading-tight tracking-wide uppercase text-[#1a1a1a]">
                КОНТРАКТ НА <span className="text-[#c0392b]">СВО</span>
              </span>
            </div>

            {/* Legal links */}
            <nav className="flex flex-col gap-2">
              {[
                "Политика конфиденциальности",
                "Пользовательское соглашение",
                "Политика в отношении обработки персональных данных оператора сайта",
                "Отказ от ответственности",
              ].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-[#1a1a1a] text-sm underline underline-offset-2 hover:text-[#c0392b] transition-colors leading-snug"
                >
                  {link}
                </a>
              ))}
            </nav>

            <p className="text-[#1a1a1a] text-sm">ООО &quot;ЦПК&quot;</p>
            <p className="text-[#1a1a1a] text-sm">© 2022 – 2026 г.</p>
          </div>

          {/* Меню */}
          <div className="flex flex-col gap-3">
            <p className="text-[#c0392b] font-semibold text-base mb-1">Меню</p>
            {menu.map((item) => (
              <a
                key={item}
                href="#"
                className="text-[#1a1a1a] text-sm hover:text-[#c0392b] transition-colors leading-snug"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Специализации */}
          <div className="flex flex-col gap-3">
            <p className="text-[#c0392b] font-semibold text-base mb-1">Специализации</p>
            {specializations.map((item) => (
              <a
                key={item}
                href="#"
                className="text-[#1a1a1a] text-sm hover:text-[#c0392b] transition-colors leading-snug"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Города */}
          <div className="flex flex-col gap-3">
            <p className="text-[#c0392b] font-semibold text-base mb-1">Города</p>
            {cities.map((item) => (
              <a
                key={item}
                href="#"
                className="text-[#1a1a1a] text-sm hover:text-[#c0392b] transition-colors leading-snug"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Войска */}
          <div className="flex flex-col gap-3">
            <p className="text-[#c0392b] font-semibold text-base mb-1">Войска</p>
            {troops.map((item) => (
              <a
                key={item}
                href="#"
                className="text-[#1a1a1a] text-sm hover:text-[#c0392b] transition-colors leading-snug"
              >
                {item}
              </a>
            ))}
          </div>

        </div>
      </div>
    </footer>
  )
}
