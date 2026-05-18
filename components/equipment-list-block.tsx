const categories = [
  {
    title: "Рюкзак тактический",
    items: ["Пенка", "Спальный мешок", "Дождевик", "Средства личной гигиены"],
  },
  {
    title: "Снаряжение",
    items: ["Берцы", "Перчатки", "Тактические очки", "Карабины", "Фонарик"],
  },
  {
    title: "Одежда",
    items: ["Термобельё (верх/низ)", "Носки", "Нижнее бельё"],
  },
  {
    title: "Аптечка",
    items: ["Гель противоожеговый", "Пластырь", "Статин", "Ножницы"],
  },
]

const icons = [
  { src: "/images/equipment/backpack.jpg",  alt: "Тактический рюкзак" },
  { src: "/images/equipment/gloves.jpg",    alt: "Перчатки" },
  { src: "/images/equipment/goggles.jpg",   alt: "Тактические очки" },
  { src: "/images/equipment/first-aid.jpg", alt: "Аптечка" },
  { src: "/images/equipment/grenades.jpg",  alt: "Гранаты" },
  { src: "/images/equipment/radio.jpg",     alt: "Рация" },
  { src: "/images/equipment/vest.jpg",      alt: "Бронежилет" },
  { src: "/images/equipment/mat.jpg",       alt: "Пенка" },
  { src: "/images/equipment/boots.jpg",     alt: "Берцы" },
  { src: "/images/equipment/raincoat.jpg",  alt: "Дождевик" },
  { src: "/images/equipment/jacket.jpg",    alt: "Камуфляж" },
  { src: "/images/equipment/tourniquet.jpg",alt: "Жгут" },
]

export function EquipmentListBlock() {
  return (
    <section style={{ backgroundColor: "#ffffff" }}>
    <div
      style={{
        maxWidth: 1200,
        margin: "0 auto",
        padding: "clamp(2rem, 4vw, 3.5rem) clamp(1rem, 4vw, 2rem)",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "clamp(2rem, 4vw, 4rem)",
          alignItems: "start",
        }}
        className="equipment-list-grid"
      >
        {/* Left: categories */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(1.5rem, 3vw, 2.5rem)",
            alignItems: "start",
          }}
          className="equipment-categories"
        >
          {categories.map((cat) => (
            <div key={cat.title}>
              {/* Category heading with checkmark */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
                <span
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    backgroundColor: "#c0392b",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <svg width="11" height="8" viewBox="0 0 11 8" fill="none">
                    <path d="M1 4L4 7L10 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontWeight: 700,
                    fontSize: "clamp(0.875rem, 1.2vw, 1rem)",
                    color: "var(--color-foreground)",
                    lineHeight: 1.3,
                  }}
                >
                  {cat.title}
                </span>
              </div>

              {/* Items list */}
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "0.3rem" }}>
                {cat.items.map((item) => (
                  <li
                    key={item}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "0.5rem",
                      fontFamily: "var(--font-sans)",
                      fontSize: "clamp(0.8125rem, 1.1vw, 0.9375rem)",
                      color: "var(--color-foreground)",
                      lineHeight: 1.5,
                    }}
                  >
                    <span style={{ color: "#c0392b", marginTop: "0.25em", flexShrink: 0, fontSize: "0.55rem" }}>●</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Right: icons grid 4×3 */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "clamp(0.5rem, 1.5vw, 1rem)",
          }}
        >
          {icons.map((icon) => (
            <div
              key={icon.src}
              style={{
                aspectRatio: "1",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                src={icon.src}
                alt={icon.alt}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  filter: "grayscale(100%)",
                }}
              />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .equipment-list-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 480px) {
          .equipment-categories { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
    </section>
  )
}
