"use client"

import Image from "next/image"
import { useSiteContent } from "@/lib/content-context"

export function ExtraRewardsBlock() {
  const { content } = useSiteContent()
  const items = content.extraRewards

  return (
    <section className="w-full bg-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">
          Дополнительные{" "}
          <span style={{ color: "#c0392b" }}>вознаграждения</span>
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <div key={i} className="flex flex-col gap-2">
              <div className="flex items-center gap-3">
                <div className="relative shrink-0 w-14 h-14">
                  <Image
                    src={item.iconSrc}
                    alt={item.iconAlt}
                    fill
                    className="object-contain"
                    unoptimized={item.iconSrc.startsWith("data:")}
                  />
                </div>
                <span className="text-xl font-bold text-gray-900 leading-tight">
                  {item.amount}
                </span>
              </div>
              <p className="text-sm text-gray-500 leading-snug">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
