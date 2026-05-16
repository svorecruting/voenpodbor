"use client"

import Image from "next/image"
import { useSiteContent } from "@/lib/content-context"

export function BonusesBlock() {
  const { content } = useSiteContent()
  const items = content.bonuses

  return (
    <section className="w-full bg-white py-12">
      <div className="max-w-[1200px] mx-auto px-6">
        <h2 className="text-2xl sm:text-4xl font-bold text-foreground mb-8">
          <span className="text-[#c0392b]">Премии</span>{" "}
          <span>за выполненные задачи</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
          {items.map((item, index) => (
            <div key={index} className="flex items-center gap-6">
              {/* Icon */}
              <div className="flex-shrink-0 w-[100px] h-[60px] sm:w-[140px] sm:h-[80px] relative">
                <Image
                  src={item.iconSrc}
                  alt={item.iconAlt}
                  fill
                  className="object-contain"
                  unoptimized={item.iconSrc.startsWith("data:")}
                />
              </div>
              {/* Text */}
              <div className="flex flex-col gap-1">
                <span className="text-xl sm:text-[28px] font-bold text-foreground leading-tight">
                  {item.amount}
                </span>
                <span className="text-[15px] text-muted-foreground leading-snug">
                  {item.description}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
