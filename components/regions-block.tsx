"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"

const cities = [
  { name: "Санкт-Петербург", image: "/cities/spb.jpg" },
  { name: "Нижний Новгород", image: "/cities/nn.jpg" },
  { name: "Краснодар", image: "/cities/krasnodar.jpg" },
  { name: "Казань", image: "/cities/kazan.jpg" },
  { name: "Уфа", image: "/cities/ufa.jpg" },
  { name: "Тюмень", image: "/cities/tyumen.jpg" },
  { name: "Челябинск", image: "/cities/chelyabinsk.jpg" },
  { name: "Самара", image: "/cities/samara.jpg" },
]

const VISIBLE = 3

export function RegionsBlock() {
  const [startIndex, setStartIndex] = useState(0)

  const canPrev = startIndex > 0
  const canNext = startIndex + VISIBLE < cities.length

  const prev = () => {
    if (canPrev) setStartIndex((i) => i - 1)
  }

  const next = () => {
    if (canNext) setStartIndex((i) => i + 1)
  }

  const visible = cities.slice(startIndex, startIndex + VISIBLE)

  return (
    <section className="bg-white py-14 px-6">
      <div className="max-w-6xl mx-auto pr-16">
        {/* Heading */}
        <h2 className="text-3xl font-bold mb-10">
          <span className="text-[#c0392b]">Регионы</span>{" "}
          <span className="text-[#1a1a1a]">для отправки</span>
        </h2>

        {/* Slider row — relative so arrow can be anchored to image center */}
        <div className="relative">
          {/* Cards */}
          <div className="flex gap-6">
            {visible.map((city) => (
              <div key={city.name} className="flex flex-col gap-3 flex-1 min-w-0">
                {/* Photo */}
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden">
                  <Image
                    src={city.image}
                    alt={city.name}
                    fill
                    className="object-cover"
                  />
                </div>
                {/* Name */}
                <p className="text-[#1a1a1a] text-lg font-normal">{city.name}</p>
                {/* Button */}
                <button className="self-start bg-[#c0392b] hover:bg-[#a93226] text-white text-sm font-medium px-4 py-2 rounded-md transition-colors">
                  Подробнее
                </button>
              </div>
            ))}

            {/* Phantom cards to keep layout stable when fewer than 3 */}
            {visible.length < VISIBLE &&
              Array.from({ length: VISIBLE - visible.length }).map((_, i) => (
                <div key={`ph-${i}`} className="flex-1 min-w-0" />
              ))}
          </div>

          {/* Arrow — absolutely positioned at the right edge, vertically centered
              within the image area. The image uses aspect-[4/3], so its center
              sits at 50% of (width/3 * 3/4) = 37.5% of the container width from top,
              which we approximate with top-[calc(75%/2)] relative to the card row.
              Using a simple "top-[37.5%]" works because the image takes 75% of
              each card's total height when accounting for the text below.           */}
          <div
            className="absolute right-[-56px] flex flex-col gap-2"
            style={{ top: "calc(75% / 2 - 24px)" }}
          >
            {canPrev && (
              <button
                onClick={prev}
                className="w-12 h-12 rounded-full bg-[#3a3a3a] hover:bg-[#555] flex items-center justify-center text-white transition-colors"
                aria-label="Назад"
              >
                <ChevronLeft size={22} />
              </button>
            )}
            {canNext && (
              <button
                onClick={next}
                className="w-12 h-12 rounded-full bg-[#3a3a3a] hover:bg-[#555] flex items-center justify-center text-white transition-colors"
                aria-label="Вперёд"
              >
                <ChevronRight size={22} />
              </button>
            )}
          </div>
        </div>

        {/* Все регионы */}
        <div className="flex justify-center mt-12">
          <button className="bg-[#c0392b] hover:bg-[#a93226] text-white font-bold text-base px-20 py-4 rounded-xl transition-colors">
            Все регионы
          </button>
        </div>
      </div>
    </section>
  )
}
