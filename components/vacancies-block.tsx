"use client"

import Link from "next/link"
import { useSiteContent } from "@/lib/content-context"

export function VacanciesBlock() {
  const { content } = useSiteContent()
  const v = content.vacancies

  return (
    <section
      style={{
        backgroundColor: "#1e1e1e",
        paddingLeft: "clamp(0.75rem, 3vw, 4rem)",
        paddingRight: "clamp(0.75rem, 3vw, 4rem)",
        paddingTop: "clamp(1.5rem, 4vw, 4rem)",
        paddingBottom: "clamp(1.5rem, 4vw, 4rem)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <h2
          className="text-white capture-heading leading-tight text-balance"
          style={{
            fontSize: "clamp(1.4rem, 4.5vw, 2.4rem)", fontFamily: "'Capture it', sans-serif", fontWeight: 400,
            marginBottom: "clamp(1rem, 3vw, 2.5rem)",
          }}
        >
          <span style={{ color: "#4d675a" }}>
            {v.heading.split(" ").slice(0, 1).join(" ")}
          </span>{" "}
          {v.heading.split(" ").slice(1).join(" ")}
        </h2>

        {/* Stacks on mobile, two columns from 580px */}
        <div
          className="vacancies-grid"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "clamp(1rem, 2.5vw, 1.5rem)",
          }}
        >
          {/* Left card — image + text */}
          <div className="bg-white rounded-2xl overflow-hidden">
            <div className="w-full overflow-hidden" style={{ height: "clamp(160px, 40vw, 280px)" }}>
              <img
                src="/soldier-tank.jpg"
                alt="Военнослужащий"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
              />
            </div>
            <div style={{ padding: "clamp(1rem, 3vw, 1.5rem)" }}>
              <h3
                className="text-[#1e1e1e] font-bold leading-snug"
                style={{ fontSize: "clamp(0.9rem, 2.5vw, 1.25rem)", marginBottom: "0.75rem" }}
              >
                {v.cardHeading}
              </h3>
              <p className="text-gray-600 leading-relaxed" style={{ fontSize: "clamp(0.75rem, 2vw, 0.875rem)", marginBottom: "0.75rem" }}>
                {v.cardBody}
              </p>
              <ul style={{ display: "flex", flexDirection: "column", gap: "0.25rem", listStyle: "none", margin: 0, padding: 0 }}>
                {v.cardBullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-gray-600" style={{ fontSize: "clamp(0.75rem, 2vw, 0.875rem)" }}>
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-500 shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right side — vacancies list + button */}
          <div style={{ display: "flex", flexDirection: "column", gap: "clamp(0.75rem, 2vw, 1rem)" }}>
            <div className="bg-white rounded-2xl" style={{ padding: "clamp(1rem, 3vw, 1.5rem)" }}>
              <p className="text-[#1e1e1e] font-bold" style={{ fontSize: "clamp(0.82rem, 2.5vw, 1rem)", marginBottom: "clamp(0.75rem, 2vw, 1rem)" }}>
                {v.listHeading}
              </p>
              <div className="divide-y divide-gray-100">
                {v.vacancies.map((vacancy, i) => (
                  <Link key={i} href="/vakansii" className="flex items-center justify-between hover:bg-gray-50 transition-colors rounded-lg" style={{ padding: "clamp(0.5rem, 1.5vw, 0.75rem) 0", gap: "0.5rem", textDecoration: "none" }}>
                    <span className="text-[#1e1e1e]" style={{ fontSize: "clamp(0.75rem, 2vw, 0.875rem)" }}>
                      {vacancy.name}
                      {vacancy.label && (
                        <> <span style={{ color: "#4d675a" }} className="font-medium">({vacancy.label})</span></>
                      )}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                        <path d="M2 12L12 2M12 2H4M12 2V10" stroke="#4d675a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <span className="text-gray-400" style={{ fontSize: "clamp(0.7rem, 1.8vw, 0.875rem)", whiteSpace: "nowrap" }}>подробнее</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/vakansii"
              className="text-white font-semibold rounded-xl hover:opacity-90 transition-opacity w-full"
              style={{
                backgroundColor: "#4d675a",
                fontSize: "clamp(0.82rem, 2.5vw, 0.875rem)",
                padding: "clamp(0.65rem, 2vw, 1rem) clamp(1rem, 3vw, 2rem)",
                minHeight: 44,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textDecoration: "none",
              }}
            >
              {v.buttonLabel}
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 580px) {
          .vacancies-grid {
            display: grid !important;
            grid-template-columns: 1fr 1fr;
            align-items: start;
          }
        }
      `}</style>
    </section>
  )
}
