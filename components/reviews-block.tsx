"use client"

import { useSiteContent } from "@/lib/content-context"

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1 mt-auto pt-4">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="#f5a623" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  )
}

export function ReviewsBlock() {
  const { content } = useSiteContent()
  const reviews = content.reviews

  return (
    <section
      className="bg-white"
      style={{
        paddingLeft: "clamp(0.75rem, 3vw, 4rem)",
        paddingRight: "clamp(0.75rem, 3vw, 4rem)",
        paddingTop: "clamp(1.5rem, 4vw, 4rem)",
        paddingBottom: "clamp(1.5rem, 4vw, 4rem)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <h2
          className="capture-heading text-balance"
          style={{
            fontSize: "clamp(1.4rem, 4.5vw, 2.4rem)", fontFamily: "\'CaptureIt\', sans-serif", fontWeight: 400,
            marginBottom: "clamp(1rem, 3vw, 2.5rem)",
          }}
        >
          <span style={{ color: "#c0392b" }}>Отзывы</span>{" "}
          <span style={{ color: "#1a1a1a" }}>людей, которым мы помогли</span>
        </h2>

        {/* 1 col mobile → 2 cols from 480px → 3 from 720px */}
        <div
          className="reviews-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "clamp(0.75rem, 2vw, 1.5rem)",
          }}
        >
          {reviews.map((review, i) => (
            <div
              key={i}
              className="flex flex-col rounded-2xl"
              style={{ backgroundColor: "#f0f2f5", padding: "clamp(0.875rem, 2.5vw, 1.5rem)" }}
            >
              <p className="text-[#1a1a1a] font-bold" style={{ fontSize: "clamp(0.85rem, 2.5vw, 1rem)", marginBottom: "0.5rem" }}>
                {review.name}
              </p>
              <p className="text-[#4a4a4a] leading-relaxed" style={{ fontSize: "clamp(0.75rem, 2vw, 0.875rem)" }}>
                {review.text}
              </p>
              <Stars count={review.stars} />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (min-width: 480px) {
          .reviews-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (min-width: 720px) {
          .reviews-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
      `}</style>
    </section>
  )
}
