import Image from "next/image"

const items = [
  {
    amount: "8 000 ₽",
    description: "за каждые сутки участия в наступательных действиях",
    icon: { src: "/icons/icon5.png", alt: "Военная каска" },
  },
  {
    amount: "500 000 ₽",
    description: "за захват техники противника",
    icon: { src: "/icons/icon6.png", alt: "Бронетехника" },
  },
  {
    amount: "200 000 ₽",
    description: "за уничтожение танка",
    icon: { src: "/icons/icon7.png", alt: "Кулак — символ силы" },
  },
  {
    amount: "50 000 ₽",
    description: "за день боевых операций на бронетехнике",
    icon: { src: "/icons/icon8.png", alt: "Гусеница бронетехники" },
  },
  {
    amount: "50 000 ₽",
    description: "за каждый километр продвижения",
    icon: { src: "/icons/icon9.png", alt: "Карта с локацией и солдатом" },
  },
  {
    amount: "20 000 ₽",
    description: "доплата за наличие несовершеннолетнего ребёнка",
    icon: { src: "/icons/icon10.png", alt: "Ребёнок" },
  },
  {
    amount: "3 000 000 ₽",
    description: "единовременное пособие при ранении, травме или контузии",
    icon: { src: "/icons/icon11.png", alt: "Пачки денег" },
  },
  {
    amount: "5 окладов",
    description: "премия за награждение государственными наградами",
    icon: { src: "/icons/icon12.png", alt: "Герб России" },
  },
]

export function ExtraRewardsBlock() {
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
                <div className="relative shrink-0 w-14 h-14">
                  <Image
                    src={item.icon.src}
                    alt={item.icon.alt}
                    fill
                    className="object-contain"
                  />
                </div>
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
