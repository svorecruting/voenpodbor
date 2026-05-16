export function ExtraRewardsBlock() {
  const items = [
    {
      amount: "8 000 ₽",
      description: "за каждые сутки участия в наступательных действиях",
      icon: (
        <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16">
          {/* Helmet */}
          <ellipse cx="40" cy="38" rx="24" ry="18" fill="#555"/>
          <rect x="16" y="44" width="48" height="8" rx="4" fill="#444"/>
          <rect x="24" y="52" width="8" height="10" rx="2" fill="#444"/>
          <rect x="48" y="52" width="8" height="10" rx="2" fill="#444"/>
          <ellipse cx="40" cy="36" rx="18" ry="12" fill="#666"/>
          <rect x="30" y="28" width="20" height="6" rx="3" fill="#555"/>
          {/* visor */}
          <path d="M20 50 Q40 58 60 50" stroke="#333" strokeWidth="2" fill="none"/>
        </svg>
      ),
    },
    {
      amount: "500 000 ₽",
      description: "за захват техники противника",
      icon: (
        <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16">
          {/* Tank */}
          <rect x="12" y="40" width="56" height="20" rx="4" fill="#555"/>
          <rect x="18" y="32" width="36" height="14" rx="3" fill="#666"/>
          <rect x="38" y="26" width="22" height="8" rx="2" fill="#555"/>
          <rect x="56" y="22" width="16" height="4" rx="2" fill="#444"/>
          {/* Tracks */}
          <rect x="8" y="52" width="64" height="10" rx="5" fill="#444"/>
          <circle cx="16" cy="57" r="4" fill="#555"/>
          <circle cx="28" cy="57" r="4" fill="#555"/>
          <circle cx="40" cy="57" r="4" fill="#555"/>
          <circle cx="52" cy="57" r="4" fill="#555"/>
          <circle cx="64" cy="57" r="4" fill="#555"/>
        </svg>
      ),
    },
    {
      amount: "200 000 ₽",
      description: "за уничтожение танка",
      icon: (
        <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16">
          {/* Fist / explosion */}
          <circle cx="40" cy="40" r="16" fill="#555"/>
          <path d="M30 28 L28 18 M40 26 L40 14 M50 28 L52 18 M54 38 L66 36 M26 38 L14 36 M32 50 L26 60 M48 50 L54 60" stroke="#555" strokeWidth="3" strokeLinecap="round"/>
          {/* fist shape */}
          <rect x="28" y="34" width="24" height="14" rx="4" fill="#444"/>
          <rect x="28" y="30" width="6" height="8" rx="2" fill="#444"/>
          <rect x="35" y="29" width="6" height="8" rx="2" fill="#444"/>
          <rect x="42" y="30" width="6" height="8" rx="2" fill="#444"/>
          <rect x="24" y="36" width="6" height="10" rx="2" fill="#555"/>
        </svg>
      ),
    },
    {
      amount: "50 000 ₽",
      description: "за день боевых операций на бронитехнике",
      icon: (
        <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16">
          {/* Armor plate / bricks */}
          <rect x="10" y="20" width="60" height="12" rx="2" fill="#555" transform="rotate(-10 40 40)"/>
          <rect x="10" y="34" width="60" height="12" rx="2" fill="#666" transform="rotate(-10 40 40)"/>
          <rect x="10" y="48" width="60" height="12" rx="2" fill="#555" transform="rotate(-10 40 40)"/>
          <circle cx="68" cy="16" r="4" fill="#888"/>
          <circle cx="72" cy="22" r="3" fill="#999"/>
          <circle cx="66" cy="24" r="2" fill="#aaa"/>
        </svg>
      ),
    },
    {
      amount: "50 000 ₽",
      description: "за каждый километр продвижения",
      icon: (
        <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16">
          {/* Map pin with flag */}
          <path d="M40 12 C28 12 20 22 20 32 C20 48 40 68 40 68 C40 68 60 48 60 32 C60 22 52 12 40 12Z" fill="#555"/>
          <circle cx="40" cy="32" r="10" fill="#fff"/>
          <path d="M36 26 L36 38 M36 26 L48 29 L36 32" fill="#555" stroke="#555" strokeWidth="1.5"/>
        </svg>
      ),
    },
    {
      amount: "20 000 ₽",
      description: "доплата за наличие несовершеннолетнего ребёнка",
      icon: (
        <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16">
          {/* Child figure */}
          <circle cx="40" cy="22" r="11" fill="#555"/>
          <path d="M26 44 C26 36 54 36 54 44 L54 66 L46 66 L46 54 L34 54 L34 66 L26 66 Z" fill="#555"/>
          <path d="M26 44 L18 56" stroke="#555" strokeWidth="6" strokeLinecap="round"/>
          <path d="M54 44 L62 56" stroke="#555" strokeWidth="6" strokeLinecap="round"/>
        </svg>
      ),
    },
    {
      amount: "3 000 000 ₽",
      description: "единовременное пособие при ранении, травме или контузии",
      icon: (
        <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16">
          {/* Money stack */}
          <ellipse cx="40" cy="58" rx="28" ry="8" fill="#444"/>
          <rect x="12" y="46" width="56" height="14" rx="4" fill="#555"/>
          <ellipse cx="40" cy="46" rx="28" ry="6" fill="#666"/>
          <rect x="12" y="34" width="56" height="14" rx="4" fill="#555"/>
          <ellipse cx="40" cy="34" rx="28" ry="6" fill="#777"/>
          <rect x="12" y="24" width="56" height="12" rx="4" fill="#666"/>
          <ellipse cx="40" cy="24" rx="28" ry="6" fill="#888"/>
          <text x="40" y="27" textAnchor="middle" fontSize="10" fill="#444" fontWeight="bold">₽</text>
        </svg>
      ),
    },
    {
      amount: "5 окладов",
      description: "премия за награждение государственными наградами",
      icon: (
        <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16">
          {/* Russian coat of arms style eagle */}
          <path d="M40 14 C40 14 32 10 28 18 C24 26 30 30 30 30 C30 30 22 28 20 36 C18 44 26 46 26 46 C26 46 20 50 22 58 C24 66 34 64 40 60 C46 64 56 66 58 58 C60 50 54 46 54 46 C54 46 62 44 60 36 C58 28 50 30 50 30 C50 30 56 26 52 18 C48 10 40 14 40 14Z" fill="#555"/>
          <circle cx="40" cy="38" r="10" fill="#fff"/>
          <path d="M36 34 L36 42 M40 32 L40 44 M44 34 L44 42" stroke="#555" strokeWidth="2"/>
          <path d="M34 38 L46 38" stroke="#555" strokeWidth="2"/>
        </svg>
      ),
    },
  ]

  return (
    <section className="w-full bg-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-foreground mb-10">
          Дополнительные{" "}
          <span style={{ color: "#c0392b" }}>вознаграждения</span>
        </h2>

        {/* 4-column grid, 2 rows */}
        <div className="grid grid-cols-4 gap-x-8 gap-y-10">
          {items.map((item, i) => (
            <div key={i} className="flex flex-col gap-2">
              {/* Icon + amount row */}
              <div className="flex items-center gap-3">
                <div className="shrink-0">{item.icon}</div>
                <span className="text-xl font-bold text-gray-900 leading-tight">
                  {item.amount}
                </span>
              </div>
              {/* Description */}
              <p className="text-sm text-gray-500 leading-snug">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
