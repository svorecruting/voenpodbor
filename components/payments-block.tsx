"use client"

import { useSiteContent } from "@/lib/content-context"

export function PaymentsBlock() {
  const { content } = useSiteContent()
  const payments = content.payments
  const left = payments.slice(0, 4)
  const right = payments.slice(4, 8)

  const Row = ({ item }: { item: typeof payments[0] }) => (
    <div
      className="flex items-center rounded-2xl"
      style={{
        backgroundColor: "#f0f0f0",
        gap: "clamp(0.75rem, 2vw, 1.5rem)",
        padding: "clamp(0.75rem, 2vw, 1.25rem) clamp(0.75rem, 2vw, 1.5rem)",
      }}
    >
      <span
        className="flex-shrink-0 font-medium"
        style={{ color: "#b0b0b0", fontSize: "clamp(0.8rem, 1.1vw, 1rem)", minWidth: "1.5rem" }}
      >
        {item.num}
      </span>
      <span
        className="flex-1 text-foreground whitespace-pre-line leading-snug"
        style={{ fontSize: "clamp(0.8rem, 1.1vw, 0.9375rem)" }}
      >
        {item.label}
      </span>
      <span
        className="flex-shrink-0 font-bold text-right"
        style={{ color: "var(--cta-red)", fontSize: "clamp(0.8rem, 1.3vw, 1.0625rem)" }}
      >
        {item.amount}
      </span>
    </div>
  )

  return (
    <section
      className="w-full bg-background font-sans"
      style={{
        paddingLeft: "clamp(0.75rem, 3vw, 4rem)",
        paddingRight: "clamp(0.75rem, 3vw, 4rem)",
        paddingTop: "clamp(2rem, 4vw, 4rem)",
        paddingBottom: "clamp(2rem, 4vw, 4rem)",
      }}
    >
      <h2
        className="font-bold text-foreground text-balance"
        style={{
          fontSize: "clamp(1.3rem, 3vw, 2.5rem)",
          marginBottom: "clamp(1.5rem, 3vw, 2.5rem)",
        }}
      >
        Денежные{" "}
        <span style={{ color: "var(--cta-red)" }}>выплаты</span>{" "}
        контрактникам в зоне СВО
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))",
          gap: "clamp(0.5rem, 1.5vw, 0.75rem)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "clamp(0.5rem, 1vw, 0.75rem)" }}>
          {left.map((p, i) => <Row key={i} item={p} />)}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "clamp(0.5rem, 1vw, 0.75rem)" }}>
          {right.map((p, i) => <Row key={i} item={p} />)}
        </div>
      </div>
    </section>
  )
}
