const ITEMS: { text: string; highlight?: boolean }[] = [
  { text: "Регулярный отпуск не реже одного раза в полгода длительностью не менее 14 дней" },
  { text: "Дополнительный отпуск до 35 дней" },
  { text: "Увеличение продолжительности основного отпуска на 15 суток при службе за пределами Российской Федерации" },
  { text: "Медицинское обслуживание и бесплатное обеспечение лекарствами" },
  { text: "Санаторно-курортное лечение и реабилитация" },
  { text: "Путевки в дома отдыха, на базы отдыха, в пансионаты, на туристские базы", highlight: true },
  { text: "Право выхода на пенсию после выслуги 20 лет", highlight: true },
  { text: "Повышение квалификации и помощь в получении новой профессии", highlight: true },
  { text: "За контрактниками сохраняют рабочие места — трудовые договоры с ними не прекращаются, а приостанавливаются" },
  { text: "Служебное жильё на период военной службы или компенсация фактических затрат на аренду жилья" },
  { text: "Отсрочка по ипотеке, кредитам, кредитным картам для участников СВО и членов их семей на срок участия в СВО плюс 30 дней", highlight: true },
  { text: "Предоставление жилищной субсидии для покупки квартиры или строительства дома", highlight: true },
  { text: "Выделение земельных участков для строительства индивидуальных жилых домов" },
  { text: "Возможность вступить в накопительно-ипотечную систему жилищного обеспечения через 3 года службы." },
]

export function AdditionalBenefitsBlock() {
  return (
    <section
      style={{
        backgroundColor: "#f5f5f5",
        padding: "clamp(2rem, 4vw, 3.5rem) 0",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 clamp(1rem, 4vw, 2rem)",
        }}
      >
        <p
          style={{
            fontWeight: 700,
            fontSize: "clamp(0.95rem, 1.5vw, 1.0625rem)",
            marginBottom: "1.25rem",
            color: "var(--color-foreground)",
          }}
        >
          Дополнительные льготы контрактникам
        </p>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.55rem" }}>
          {ITEMS.map((item, i) => (
            <li
              key={i}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "0.6rem",
                fontSize: "clamp(0.8rem, 1.2vw, 0.9375rem)",
                lineHeight: 1.55,
                color: item.highlight ? "#1a4fa0" : "var(--color-foreground)",
              }}
            >
              <span style={{ flexShrink: 0, marginTop: "0.25rem" }}>•</span>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
