export function ContractSigningBlock() {
  return (
    <section style={{ backgroundColor: "#ffffff" }}>
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "clamp(2rem, 4vw, 3.5rem) clamp(1rem, 4vw, 2rem)",
          borderTop: "1px solid #f0f0f0",
        }}
      >
        <h2
          style={{
            fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
            fontWeight: 700,
            margin: "0 0 1rem",
            lineHeight: 1.2,
          }}
        >
          <span style={{ color: "#c0392b" }}>Подписание</span>{" "}
          <span style={{ color: "#1a1a1a" }}>контракта</span>
        </h2>
        <p
          style={{
            fontSize: "clamp(0.875rem, 1.2vw, 1rem)",
            color: "#444",
            lineHeight: 1.7,
            maxWidth: 800,
            margin: 0,
          }}
        >
          Остается поставить подпись в контракте и ожидать отправки сначала в учебную, а затем и в боевую часть. Минобороны РФ обеспечивает военнослужащих базовым комплектом снаряжения.
        </p>
      </div>
    </section>
  )
}
