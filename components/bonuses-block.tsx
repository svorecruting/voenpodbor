export function BonusesBlock() {
  const items = [
    {
      amount: "300 000 ₽",
      description: "за ликвидацию HIMARS",
      icon: (
        /* HIMARS — flat silhouette icon, same dark charcoal palette */
        <svg viewBox="0 0 160 90" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Cab */}
          <rect x="104" y="36" width="38" height="38" rx="3" fill="#3d3d3d"/>
          <rect x="109" y="40" width="26" height="16" rx="2" fill="#5c5c5c"/>
          {/* Chassis */}
          <rect x="8" y="52" width="134" height="22" rx="3" fill="#3d3d3d"/>
          {/* Launcher rail */}
          <rect x="6" y="40" width="100" height="14" rx="2" fill="#4a4a4a"/>
          {/* Rocket tubes — 6 tubes in 2 rows of 3 */}
          {[0,1,2].map(i => (
            <g key={i}>
              <rect x={12 + i * 29} y={12} width={18} height={30} rx={3} fill="#3d3d3d"/>
              <rect x={12 + i * 29} y={10} width={18} height={6} rx={2} fill="#555"/>
              <line x1={12 + i * 29 + 9} y1={10} x2={12 + i * 29 + 9} y2={6} stroke="#666" strokeWidth={2}/>
            </g>
          ))}
          {/* Wheels */}
          {[26, 60, 96, 126].map((x, i) => (
            <g key={i}>
              <circle cx={x} cy={74} r={10} fill="#2a2a2a"/>
              <circle cx={x} cy={74} r={5} fill="#4a4a4a"/>
              <circle cx={x} cy={74} r={2} fill="#2a2a2a"/>
            </g>
          ))}
          {/* Exhaust */}
          <rect x={140} y={38} width={4} height={16} rx={2} fill="#555"/>
        </svg>
      ),
    },
    {
      amount: "500 000 ₽",
      description: "за уничтожение вражеского вертолета",
      icon: (
        /* Attack helicopter — clean flat silhouette */
        <svg viewBox="0 0 160 90" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Main rotor shaft */}
          <rect x="74" y="14" width="8" height="14" rx="2" fill="#3d3d3d"/>
          {/* Main rotor blades */}
          <rect x="4" y="18" width="148" height="6" rx="3" fill="#3d3d3d"/>
          {/* Fuselage body */}
          <path d="M28 44 Q36 30 78 28 Q108 28 128 36 L132 52 Q108 62 78 64 Q50 64 36 56 Z" fill="#3d3d3d"/>
          {/* Cockpit glass */}
          <path d="M28 44 Q36 30 62 30 L68 52 Q50 56 36 56 Z" fill="#5c5c5c"/>
          {/* Nose tip */}
          <path d="M28 44 L14 50 Q22 56 36 56 Z" fill="#4a4a4a"/>
          {/* Tail boom */}
          <rect x="128" y="46" width="26" height="8" rx="4" fill="#3d3d3d"/>
          {/* Tail fin vertical */}
          <polygon points="148,30 156,46 148,54" fill="#3d3d3d"/>
          {/* Tail rotor */}
          <rect x="152" y="22" width="5" height="26" rx="2" fill="#3d3d3d"/>
          {/* Weapon pods */}
          <rect x="52" y="60" width="26" height="7" rx="2" fill="#4a4a4a"/>
          <rect x="90" y="60" width="26" height="7" rx="2" fill="#4a4a4a"/>
          {/* Skids */}
          <rect x="44" y="68" width="78" height="4" rx="2" fill="#3d3d3d"/>
          <line x1="54" y1="64" x2="54" y2="72" stroke="#3d3d3d" strokeWidth="3"/>
          <line x1="112" y1="64" x2="112" y2="72" stroke="#3d3d3d" strokeWidth="3"/>
          {/* Gun */}
          <rect x="6" y="50" width="24" height="4" rx="2" fill="#4a4a4a"/>
        </svg>
      ),
    },
    {
      amount: "200 000 ₽",
      description: "за уничтожение танка",
      icon: (
        /* MBT Tank — clean flat silhouette */
        <svg viewBox="0 0 160 90" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Track left */}
          <rect x="6" y="54" width="148" height="28" rx="7" fill="#2a2a2a"/>
          {/* Track pads */}
          {[0,1,2,3,4,5,6].map(i => (
            <rect key={i} x={8 + i*20} y={54} width={16} height={28} rx={4} fill="#353535"/>
          ))}
          {/* Road wheels */}
          {[18, 42, 66, 90, 114, 136].map((x, i) => (
            <g key={i}>
              <circle cx={x} cy={68} r={9} fill="#222"/>
              <circle cx={x} cy={68} r={4} fill="#444"/>
            </g>
          ))}
          {/* Hull */}
          <path d="M18 36 L142 36 L148 54 L12 54 Z" fill="#3d3d3d"/>
          {/* Side skirt */}
          <rect x="10" y="48" width="140" height="8" rx="2" fill="#4a4a4a"/>
          {/* Turret */}
          <ellipse cx="80" cy="36" rx="46" ry="18" fill="#4a4a4a"/>
          {/* Turret hatch */}
          <ellipse cx="80" cy="34" rx="12" ry="8" fill="#555"/>
          {/* Gun barrel */}
          <rect x="80" y="30" width="74" height="8" rx="3" fill="#3d3d3d"/>
          {/* Muzzle brake */}
          <rect x="150" y="28" width="8" height="12" rx="2" fill="#4a4a4a"/>
          {/* ERA blocks on turret */}
          {[0,1,2].map(i => (
            <rect key={i} x={40 + i*14} y={24} width={10} height={6} rx={1} fill="#555"/>
          ))}
        </svg>
      ),
    },
    {
      amount: "100 000 ₽",
      description: "за уничтожение катера",
      icon: (
        /* Patrol boat — clean flat silhouette */
        <svg viewBox="0 0 160 90" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Hull bottom */}
          <path d="M8 64 Q14 76 80 78 Q146 76 152 64 L144 56 Q120 62 80 62 Q40 62 16 56 Z" fill="#3d3d3d"/>
          {/* Deck */}
          <rect x="22" y="42" width="118" height="20" rx="3" fill="#4a4a4a"/>
          {/* Superstructure */}
          <rect x="50" y="22" width="70" height="22" rx="3" fill="#3d3d3d"/>
          {/* Bridge windows */}
          <rect x="57" y="27" width="18" height="11" rx="2" fill="#5c5c5c"/>
          <rect x="83" y="27" width="18" height="11" rx="2" fill="#5c5c5c"/>
          {/* Slanted bridge front */}
          <polygon points="50,22 57,22 57,44 46,44" fill="#3a3a3a"/>
          {/* Mast */}
          <rect x="78" y="6" width="3" height="18" rx="1" fill="#3d3d3d"/>
          {/* Mast crossbar */}
          <rect x="68" y="12" width="22" height="2" rx="1" fill="#3d3d3d"/>
          {/* Bow */}
          <path d="M22 62 L8 64 L14 56 Z" fill="#3d3d3d"/>
          {/* Water ripples */}
          <path d="M4 76 Q40 72 80 74 Q120 72 156 76" stroke="#555" strokeWidth="1.5" fill="none" strokeDasharray="4 3"/>
          <path d="M10 82 Q50 78 80 80 Q110 78 150 82" stroke="#444" strokeWidth="1.5" fill="none" strokeDasharray="4 3"/>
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
