import Link from "next/link"

export function BplaBanner() {
  return (
    <section
      className="w-full font-sans"
      style={{
        paddingLeft: "clamp(0.75rem, 3vw, 4rem)",
        paddingRight: "clamp(0.75rem, 3vw, 4rem)",
        paddingTop: "clamp(0.75rem, 2vw, 2rem)",
        paddingBottom: "clamp(0.75rem, 2vw, 2rem)",
      }}
    >
      <div
        className="relative w-full rounded-2xl overflow-hidden"
        style={{ minHeight: "clamp(180px, 35vw, 440px)" }}
      >
        {/* Banner image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/bpla-banner.webp"
          alt="Войска беспилотных систем — служба по контракту"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full"
          style={{ objectFit: "cover", objectPosition: "center center" }}
        />

        {/* Dark overlay for button readability */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(to top, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0) 100%)",
          }}
        />

        {/* CTA button — bottom-left, same style as hero */}
        <div
          className="relative z-10 flex items-end"
          style={{
            padding: "clamp(1rem, 4vw, 2.5rem)",
            minHeight: "clamp(180px, 35vw, 440px)",
          }}
        >
          <Link
            href="https://t.me/+79150259894"
            target="_blank"
            rel="noopener noreferrer"
            className="bpla-btn inline-flex items-center justify-center font-semibold text-white transition-colors focus:outline-none"
            style={{
              backgroundColor: "var(--cta-red)",
              fontSize: "clamp(0.85rem, 2vw, 1rem)",
              padding: "clamp(0.65rem, 2vw, 1rem) clamp(1.25rem, 4vw, 2.5rem)",
              borderRadius: "clamp(0.4rem, 1vw, 0.6rem)",
              minHeight: 44,
              textDecoration: "none",
            }}
          >
            Узнать про БПЛА
          </Link>
        </div>
      </div>

      <style>{`
        .bpla-btn:hover { background-color: var(--cta-red-hover) !important; }
      `}</style>
    </section>
  )
}
