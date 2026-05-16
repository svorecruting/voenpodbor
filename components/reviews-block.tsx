"use client"

import { useSiteContent } from "@/lib/content-context"

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1 mt-auto pt-6">
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="#f5a623"
          xmlns="http://www.w3.org/2000/svg"
        >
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
    <section className="bg-white py-14 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold mb-8">
          <span className="text-[#c0392b]">Отзывы</span>{" "}
          <span className="text-[#1a1a1a]">людей, которым мы помогли</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <div key={i} className="flex flex-col bg-[#f0f2f5] rounded-2xl p-6">
              <p className="text-[#1a1a1a] font-bold text-base mb-3">{review.name}</p>
              <p className="text-[#4a4a4a] text-sm leading-relaxed">{review.text}</p>
              <Stars count={review.stars} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
