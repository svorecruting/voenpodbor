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
    <section
      style={{
        paddingLeft: "clamp(0.75rem, 3vw, 4rem)",
        paddingRight: "clamp(0.75rem, 3vw, 4rem)",
        paddingTop: "clamp(1.5rem, 3vw, 2.5rem)",
        paddingBottom: "clamp(1.5rem, 3vw, 2.5rem)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div
          className="relative rounded-2xl overflow-visible"
          style={{ backgroundColor: "#1e1e1e" }}
        >
          <div style={{ display: "flex", alignItems: "stretch" }}>
            {/* Left content */}
            <div
              style={{
                flex: 1,
                padding: "clamp(1.25rem, 3vw, 2.5rem)",
                paddingRight: "clamp(0.75rem, 2vw, 1.5rem)",
              }}
            >
              <h2
                className="text-white font-bold leading-tight text-balance"
                style={{
                  fontSize: "clamp(1.15rem, 2.5vw, 2.25rem)",
                  marginBottom: "clamp(0.5rem, 1.5vw, 1rem)",
                }}
              >
                Получите современную{" "}
                <span style={{ color: "#c0392b" }}>экипировку</span>{" "}
                от Правительства
              </h2>

              <div
                style={{
                  width: "clamp(50px, 6vw, 80px)",
                  height: "3px",
                  backgroundColor: "#c0392b",
                  borderRadius: "2px",
                  marginBottom: "clamp(1rem, 2vw, 1.5rem)",
                }}
              />

              {/* Two-column list — wraps to 1 column on narrow */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(180px, 100%), 1fr))",
                  gap: "clamp(0.75rem, 2vw, 3rem)",
                }}
              >
                <ul style={{ display: "flex", flexDirection: "column", gap: "0.375rem", margin: 0, padding: 0 }}>
                  {itemsLeft.map((item) => (
                    <li
                      key={item}
                      className="leading-relaxed"
                      style={{ color: "#d0d0d0", fontSize: "clamp(0.72rem, 1.1vw, 0.875rem)" }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <ul style={{ display: "flex", flexDirection: "column", gap: "0.375rem", margin: 0, padding: 0 }}>
                  {itemsRight.map((item) => (
                    <li
                      key={item}
                      className="leading-relaxed"
                      style={{ color: "#d0d0d0", fontSize: "clamp(0.72rem, 1.1vw, 0.875rem)" }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: backpack — shrinks fluidly */}
            <div
              className="equipment-backpack-col relative flex-shrink-0 flex items-end justify-center"
              style={{ width: "clamp(120px, 25vw, 340px)" }}
            >
              <div
                className="absolute"
                style={{
                  width: "clamp(160px, 22vw, 320px)",
                  height: "clamp(160px, 22vw, 320px)",
                  borderRadius: "50%",
                  border: "1px solid rgba(255,255,255,0.08)",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  boxShadow: "0 0 60px 20px rgba(255,255,255,0.03)",
                }}
              />
              <img
                src="/backpack.jpg"
                alt="Тактический рюкзак"
                style={{
                  width: "90%",
                  maxWidth: "300px",
                  objectFit: "contain",
                  position: "relative",
                  marginBottom: "-2px",
                  marginTop: "clamp(-20px, -5vw, -60px)",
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
