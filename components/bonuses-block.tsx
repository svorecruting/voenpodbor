export function BonusesBlock() {
  const items = [
    {
      amount: "300 000 ₽",
      description: "за ликвидацию HIMARS",
      icon: (
        // HIMARS multiple rocket launcher
        <svg viewBox="0 0 220 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Truck body */}
          <rect x="10" y="68" width="140" height="32" rx="4" fill="#3a3a3a"/>
          {/* Cab */}
          <rect x="110" y="52" width="40" height="48" rx="3" fill="#3a3a3a"/>
          {/* Cab window */}
          <rect x="116" y="56" width="28" height="18" rx="2" fill="#6a6a6a"/>
          {/* Rocket launcher bed */}
          <rect x="8" y="56" width="105" height="18" rx="3" fill="#4a4a4a"/>
          {/* Rockets */}
          {[0,1,2,3,4,5].map((i) => (
            <g key={i} transform={`translate(${14 + i * 16}, 18)`}>
              <rect x="0" y="0" width="10" height="40" rx="2" fill="#3a3a3a"/>
              <polygon points="5,0 0,10 10,10" fill="#555"/>
              <rect x="0" y="34" width="10" height="8" rx="1" fill="#555"/>
            </g>
          ))}
          {/* Wheels */}
          <circle cx="35" cy="100" r="12" fill="#2a2a2a"/>
          <circle cx="35" cy="100" r="6" fill="#555"/>
          <circle cx="75" cy="100" r="12" fill="#2a2a2a"/>
          <circle cx="75" cy="100" r="6" fill="#555"/>
          <circle cx="115" cy="100" r="12" fill="#2a2a2a"/>
          <circle cx="115" cy="100" r="6" fill="#555"/>
          <circle cx="145" cy="100" r="12" fill="#2a2a2a"/>
          <circle cx="145" cy="100" r="6" fill="#555"/>
          {/* Exhaust pipe */}
          <rect x="148" y="56" width="5" height="20" rx="2" fill="#3a3a3a"/>
        </svg>
      ),
    },
    {
      amount: "500 000 ₽",
      description: "за уничтожение вражеского вертолета",
      icon: (
        // Attack helicopter
        <svg viewBox="0 0 220 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Main rotor blade */}
          <rect x="10" y="28" width="200" height="6" rx="3" fill="#3a3a3a"/>
          <rect x="105" y="22" width="10" height="18" rx="2" fill="#3a3a3a"/>
          {/* Fuselage */}
          <ellipse cx="105" cy="70" rx="60" ry="22" fill="#3a3a3a"/>
          {/* Nose */}
          <ellipse cx="50" cy="72" rx="18" ry="12" fill="#4a4a4a"/>
          {/* Cockpit glass */}
          <ellipse cx="52" cy="68" rx="14" ry="10" fill="#6a6a6a"/>
          {/* Tail boom */}
          <rect x="155" y="66" width="55" height="10" rx="5" fill="#3a3a3a"/>
          {/* Tail fin */}
          <polygon points="205,50 218,66 205,76" fill="#3a3a3a"/>
          {/* Tail rotor */}
          <rect x="210" y="40" width="4" height="30" rx="2" fill="#3a3a3a"/>
          {/* Skids */}
          <rect x="60" y="90" width="90" height="5" rx="2" fill="#3a3a3a"/>
          <rect x="60" y="88" width="5" height="12" rx="1" fill="#3a3a3a"/>
          <rect x="145" y="88" width="5" height="12" rx="1" fill="#3a3a3a"/>
          {/* Weapon pods */}
          <rect x="68" y="82" width="30" height="8" rx="2" fill="#4a4a4a"/>
          <rect x="110" y="82" width="30" height="8" rx="2" fill="#4a4a4a"/>
          {/* Gun barrel */}
          <rect x="30" y="75" width="22" height="4" rx="2" fill="#3a3a3a"/>
        </svg>
      ),
    },
    {
      amount: "200 000 ₽",
      description: "за уничтожение танка",
      icon: (
        // Tank
        <svg viewBox="0 0 220 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Track base */}
          <rect x="10" y="72" width="180" height="30" rx="6" fill="#2a2a2a"/>
          {/* Track segments */}
          {[0,1,2,3,4,5,6,7,8].map((i) => (
            <rect key={i} x={12 + i * 20} y="72" width="16" height="30" rx="3" fill="#3a3a3a"/>
          ))}
          {/* Wheels */}
          {[25, 55, 85, 115, 145, 170].map((x, i) => (
            <circle key={i} cx={x} cy="88" r="10" fill="#222"/>
          ))}
          {/* Hull */}
          <rect x="20" y="48" width="160" height="30" rx="4" fill="#3a3a3a"/>
          {/* Turret */}
          <ellipse cx="100" cy="50" rx="52" ry="22" fill="#4a4a4a"/>
          {/* Hatch */}
          <ellipse cx="100" cy="48" rx="14" ry="9" fill="#555"/>
          {/* Gun barrel */}
          <rect x="100" y="44" width="90" height="8" rx="3" fill="#3a3a3a"/>
          {/* Muzzle brake */}
          <rect x="186" y="42" width="10" height="12" rx="2" fill="#3a3a3a"/>
          {/* Side skirt */}
          <rect x="12" y="65" width="176" height="10" rx="2" fill="#444"/>
        </svg>
      ),
    },
    {
      amount: "100 000 ₽",
      description: "за уничтожение катера",
      icon: (
        // Patrol boat
        <svg viewBox="0 0 220 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Hull */}
          <path d="M10 75 Q30 95 110 95 Q180 95 210 75 L190 65 Q160 72 110 72 Q55 72 30 65 Z" fill="#3a3a3a"/>
          {/* Deck */}
          <rect x="35" y="50" width="148" height="22" rx="4" fill="#4a4a4a"/>
          {/* Cabin */}
          <rect x="70" y="30" width="80" height="24" rx="4" fill="#3a3a3a"/>
          {/* Cabin windows */}
          <rect x="78" y="35" width="20" height="12" rx="2" fill="#6a6a6a"/>
          <rect x="110" y="35" width="20" height="12" rx="2" fill="#6a6a6a"/>
          {/* Windshield */}
          <rect x="140" y="33" width="8" height="14" rx="1" fill="#5a5a5a" transform="skewX(-8)"/>
          {/* Antenna */}
          <rect x="108" y="10" width="3" height="22" rx="1" fill="#3a3a3a"/>
          <rect x="96" y="18" width="26" height="2" rx="1" fill="#3a3a3a"/>
          {/* Prow */}
          <path d="M35 72 Q20 80 10 75 L22 68 Z" fill="#3a3a3a"/>
          {/* Stern */}
          <path d="M183 72 Q200 80 210 75 L198 68 Z" fill="#3a3a3a"/>
          {/* Water line */}
          <path d="M8 82 Q60 88 110 86 Q160 88 212 82" stroke="#555" strokeWidth="2" fill="none"/>
        </svg>
      ),
    },
  ]

  return (
    <section className="w-full max-w-[1200px] mx-auto px-6 py-12">
      {/* Heading */}
      <h2 className="text-4xl font-bold text-foreground mb-10">
        <span className="text-[#c0392b]">Премии</span>{" "}
        <span>за выполненные задачи</span>
      </h2>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
        {items.map((item, index) => (
          <div key={index} className="flex items-center gap-6">
            {/* Icon */}
            <div className="flex-shrink-0 w-[140px] h-[80px]">
              {item.icon}
            </div>
            {/* Text */}
            <div className="flex flex-col gap-1">
              <span className="text-[28px] font-bold text-foreground leading-tight">
                {item.amount}
              </span>
              <span className="text-[15px] text-muted-foreground leading-snug">
                {item.description}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
