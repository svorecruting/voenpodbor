const payments = [
  { num: "01", label: "Единовременная\nвыплата", amount: "до 4 000 000 руб." },
  { num: "02", label: "Ежемесячная\nоплата труда", amount: "от 210 000 руб." },
  { num: "03", label: "Выплата в случае\nранения", amount: "до 3 000 000 руб." },
  { num: "04", label: "Страховая выплата\nчленам семьи от МО", amount: "12 400 000 руб." },
  { num: "05", label: "Списание долгов и\nкредитов", amount: "до 10 000 000 руб." },
  { num: "06", label: "За уничтожение\nтехники", amount: "до 500 000 руб." },
  { num: "07", label: "За каждый километр\nпродвижения", amount: "50 000 руб." },
  { num: "08", label: "За захват\nтехники", amount: "1 000 000 руб." },
]

export function PaymentsBlock() {
  const left = payments.slice(0, 4)
  const right = payments.slice(4, 8)

  return (
    <section className="w-full px-4 py-12 md:px-8 lg:px-12 font-sans bg-background">
      {/* Heading */}
      <h2
        className="font-bold text-foreground mb-10 text-balance"
        style={{ fontSize: "clamp(1.6rem, 3vw, 2.5rem)" }}
      >
        Денежные{" "}
        <span style={{ color: "var(--cta-red)" }}>выплаты</span>{" "}
        контрактникам в зоне СВО
      </h2>

      {/* Grid: two columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {/* Left column */}
        <div className="flex flex-col gap-3">
          {left.map((item) => (
            <div
              key={item.num}
              className="flex items-center gap-6 rounded-2xl px-6 py-5"
              style={{ backgroundColor: "#f0f0f0" }}
            >
              <span
                className="flex-shrink-0 font-medium"
                style={{ color: "#b0b0b0", fontSize: "1rem", minWidth: 28 }}
              >
                {item.num}
              </span>
              <span
                className="flex-1 text-foreground whitespace-pre-line leading-snug"
                style={{ fontSize: "0.9375rem" }}
              >
                {item.label}
              </span>
              <span
                className="flex-shrink-0 font-bold"
                style={{ color: "var(--cta-red)", fontSize: "1.0625rem", minWidth: 160, textAlign: "right" }}
              >
                {item.amount}
              </span>
            </div>
          ))}
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-3">
          {right.map((item) => (
            <div
              key={item.num}
              className="flex items-center gap-6 rounded-2xl px-6 py-5"
              style={{ backgroundColor: "#f0f0f0" }}
            >
              <span
                className="flex-shrink-0 font-medium"
                style={{ color: "#b0b0b0", fontSize: "1rem", minWidth: 28 }}
              >
                {item.num}
              </span>
              <span
                className="flex-1 text-foreground whitespace-pre-line leading-snug"
                style={{ fontSize: "0.9375rem" }}
              >
                {item.label}
              </span>
              <span
                className="flex-shrink-0 font-bold"
                style={{ color: "var(--cta-red)", fontSize: "1.0625rem", minWidth: 160, textAlign: "right" }}
              >
                {item.amount}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
