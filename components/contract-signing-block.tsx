"use client"

import { useSiteContent } from "@/lib/content-context"

export function ContractSigningBlock() {
  const { content } = useSiteContent()
  const { headingRed, headingDark, body } = content.contractSigning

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
          className="capture-heading"
          style={{
            fontSize: "clamp(1.6rem, 3vw, 2.4rem)", fontFamily: "\'CaptureIt\', sans-serif", fontWeight: 400,
            margin: "0 0 1rem",
            lineHeight: 1.2,
          }}
        >
          <span style={{ color: "#c0392b" }}>{headingRed}</span>{" "}
          <span style={{ color: "#1a1a1a" }}>{headingDark}</span>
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
          {body}
        </p>
      </div>
    </section>
  )
}
