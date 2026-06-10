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
        gap: "clamp(0.5rem, 2vw, 1.5rem)",
        padding: "clamp(0.65rem, 2vw, 1.25rem) clamp(0.75rem, 2vw, 1.5rem)",
      }}
    >
      <span
        className="flex-shrink-0 font-medium"
        style={{ color: "#b0b0b0", fontSize: "clamp(0.8rem, 2vw, 1rem)", minWidth: "1.25rem" }}
      >
        {item.num}
      </span>
      <span
        className="flex-1 text-foreground whitespace-pre-line leading-snug"
        style={{ fontSize: "clamp(0.75rem, 2vw, 0.9375rem)" }}
      >
        {item.label}
      </span>
      <span
        className="flex-shrink-0 font-bold text-right"
        style={{ color: "var(--cta-red)", fontSize: "clamp(0.75rem, 2.5vw, 1.0625rem)", whiteSpace: "nowrap" }}
      >
        {item.amount}
      </span>
    </div>
  )

  return (
    <section
      className="w-full font-sans"
      style={{ backgroundColor: "#ffffff" }}
      style={{
        paddingTop: "clamp(1.5rem, 4vw, 4rem)",
        paddingBottom: "clamp(1.5rem, 4vw, 4rem)",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          paddingLeft: "clamp(1rem, 4vw, 2rem)",
          paddingRight: "clamp(1rem, 4vw, 2rem)",
        }}
      >
      <h2
        className="text-foreground text-balance"
        style={{
          fontFamily: "'Capture it', sans-serif",
          fontWeight: 400,
          fontSize: "clamp(1.4rem, 4.5vw, 2.8rem)",
          marginBottom: "clamp(1rem, 3vw, 2.5rem)",
          letterSpacing: "0.01em",
        }}
      >
        Денежные{" "}
        <span style={{ color: "var(--cta-red)" }}>выплаты</span>{" "}
        контрактникам в зоне СВО
      </h2>

      {/* Single column on mobile, two columns from 580px */}
      <div className="payments-grid" style={{ display: "flex", flexDirection: "column", gap: "clamp(0.4rem, 1vw, 0.75rem)" }}>
        {payments.map((p, i) => <Row key={i} item={p} />)}
      </div>
      </div>

      <style>{`
        @media (min-width: 580px) {
          .payments-grid {
            display: grid !important;
            grid-template-columns: 1fr 1fr;
            gap: clamp(0.4rem, 1vw, 0.75rem) clamp(0.75rem, 2vw, 1.5rem);
          }
        }
      `}</style>
    </section>
  )
}
