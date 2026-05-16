import Image from "next/image"

const items = [
  {
    amount: "300 000 ₽",
    description: "за ликвидацию HIMARS",
    icon: { src: "/icons/icon1.png", alt: "HIMARS реактивная система залпового огня" },
  },
  {
    amount: "500 000 ₽",
    description: "за уничтожение вражеского вертолета",
    icon: { src: "/icons/icon2.png", alt: "Боевой вертолёт" },
  },
  {
    amount: "200 000 ₽",
    description: "за уничтожение танка",
    icon: { src: "/icons/icon3.png", alt: "Танк" },
  },
  {
    amount: "100 000 ₽",
    description: "за уничтожение катера",
    icon: { src: "/icons/icon4.png", alt: "Боевой катер" },
  },
]

export function BonusesBlock() {
  return (
    <section className="w-full bg-white py-12">
      <div className="max-w-[1200px] mx-auto px-6">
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
            <div className="flex-shrink-0 w-[160px] h-[90px] relative">
              <Image
                src={item.icon.src}
                alt={item.icon.alt}
                fill
                className="object-contain"
              />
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
      </div>
    </section>
  )
}
