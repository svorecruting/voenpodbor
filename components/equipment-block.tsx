export function EquipmentBlock() {
  const itemsLeft = [
    "1. Экипировка по сезону",
    "2. Демисезонный тактический костюм",
    "3. Ботинки тактические",
    "4. Спецперчатки",
    "5. Тёплая мужская тактическая кофта (флис)",
    "6. Коврик термоизоляционный",
  ]

  const itemsRight = [
    "7. Термобельё",
    "8. Спальный мешок",
    "9. Непромокаемый вещмешок",
    "10. Набор в подсумке/средства личной гигиены",
    "11. Тактическая медицинская аптечка в сборе",
  ]

  return (
    <section className="py-10 px-4 md:px-8 lg:px-16">
      <div className="max-w-6xl mx-auto">
        {/* Dark card with overflow for backpack image */}
        <div
          className="relative rounded-2xl overflow-visible"
          style={{ backgroundColor: "#1e1e1e" }}
        >
          <div className="flex items-stretch">
            {/* Left content */}
            <div className="flex-1 px-10 py-10 pr-6">
              {/* Heading */}
              <h2 className="text-white font-bold text-3xl lg:text-4xl leading-tight mb-4 text-balance">
                Получите современную{" "}
                <span style={{ color: "#c0392b" }}>экипировку</span>{" "}
                от Правительства
              </h2>

              {/* Red rule */}
              <div
                className="mb-6"
                style={{
                  width: "80px",
                  height: "3px",
                  backgroundColor: "#c0392b",
                  borderRadius: "2px",
                }}
              />

              {/* Two-column list */}
              <div className="flex gap-12">
                <ul className="space-y-1.5">
                  {itemsLeft.map((item) => (
                    <li
                      key={item}
                      className="text-sm leading-relaxed"
                      style={{ color: "#d0d0d0" }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <ul className="space-y-1.5">
                  {itemsRight.map((item) => (
                    <li
                      key={item}
                      className="text-sm leading-relaxed"
                      style={{ color: "#d0d0d0" }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: backpack image overflowing above */}
            <div
              className="relative flex-shrink-0 flex items-end justify-center"
              style={{ width: "340px" }}
            >
              {/* Circular glow behind backpack */}
              <div
                className="absolute"
                style={{
                  width: "320px",
                  height: "320px",
                  borderRadius: "50%",
                  border: "1px solid rgba(255,255,255,0.08)",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  boxShadow: "0 0 60px 20px rgba(255,255,255,0.03)",
                }}
              />
              {/* Backpack — overflows above the card */}
              <img
                src="/backpack.jpg"
                alt="Тактический рюкзак"
                style={{
                  width: "300px",
                  objectFit: "contain",
                  position: "relative",
                  bottom: "0",
                  marginBottom: "-2px",
                  marginTop: "-60px",
                  filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.5))",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
