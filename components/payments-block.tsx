"use client"

import { useSiteContent } from "@/lib/content-context"

export function PaymentsBlock() {
  const { content } = useSiteContent()
  const payments = content.payments
  const left = payments.slice(0, 4)
  const right = payments.slice(4, 8)

  const Row = ({ item }: { item: typeof payments[0] }) => (
    <div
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
        style={{ color: "var(--cta-red)", fontSize: "clamp(0.875rem, 2.5vw, 1.0625rem)", minWidth: 0, textAlign: "right" }}
      >
        {item.amount}
      </span>
    </div>
  )

  return (
    <section className="w-full px-4 py-12 md:px-8 lg:px-12 font-sans bg-background">
      <h2
        className="font-bold text-foreground mb-10 text-balance"
        style={{ fontSize: "clamp(1.6rem, 3vw, 2.5rem)" }}
      >
        Денежные{" "}
        <span style={{ color: "var(--cta-red)" }}>выплаты</span>{" "}
        контрактникам в зоне СВО
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <div className="flex flex-col gap-3">
          {left.map((p, i) => <Row key={i} item={p} />)}
        </div>
        <div className="flex flex-col gap-3">
          {right.map((p, i) => <Row key={i} item={p} />)}
        </div>
      </div>
    </section>
  )
}
