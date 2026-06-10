"use client"

import { useSiteContent } from "@/lib/content-context"

// Static image/layout config per document index
const DOC_STYLES = [
  { dark: true,  img: "/docs/passport.png",     imgH: "72%", imgW: "55%" },
  { dark: false, img: "/docs/military-id.png",  imgH: "72%", imgW: "55%" },
  { dark: true,  img: "/docs/inn.png",          imgH: "70%", imgW: "60%" },
  { dark: false, img: "/docs/diploma.png",      imgH: "78%", imgW: "65%" },
  { dark: true,  img: "/docs/snils.png",        imgH: "50%", imgW: "65%" },
  { dark: false, img: "/docs/certificates.png", imgH: "80%", imgW: "52%" },
]

export function DocumentsBlock() {
  const { content } = useSiteContent()
  const docs = content.documents

  return (
    <section
      className="bg-background"
      style={{
        paddingLeft: "clamp(0.75rem, 3vw, 4rem)",
        paddingRight: "clamp(0.75rem, 3vw, 4rem)",
        paddingTop: "clamp(1.5rem, 4vw, 4rem)",
        paddingBottom: "clamp(1.5rem, 4vw, 4rem)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <h2
          className="capture-heading text-foreground text-balance"
          style={{
            fontSize: "clamp(1.4rem, 4.5vw, 2.4rem)", fontFamily: "'Capture it', sans-serif", fontWeight: 400,
            marginBottom: "clamp(0.4rem, 1vw, 0.75rem)",
          }}
        >
          {docs.heading.includes("документы") ? (
            <>
              {docs.heading.split("документы")[0]}
              <span style={{ color: "#4d675a" }}>документы</span>
              {docs.heading.split("документы")[1]}
            </>
          ) : docs.heading}
        </h2>
        <p
          className="text-gray-500 leading-relaxed"
          style={{
            fontSize: "clamp(0.78rem, 2.2vw, 1rem)",
            marginBottom: "clamp(1.25rem, 3vw, 2.5rem)",
            maxWidth: "min(100%, 640px)",
          }}
        >
          {docs.subtitle}
        </p>

        <div
          className="docs-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "clamp(0.5rem, 2vw, 1rem)",
          }}
        >
          {docs.docs.map((doc, idx) => {
            const style = DOC_STYLES[idx % DOC_STYLES.length]
            return (
              <div
                key={doc.num}
                className="relative rounded-2xl overflow-hidden"
                style={{
                  backgroundColor: style.dark ? "#1e1e1e" : "#f0f2f5",
                  minHeight: "clamp(120px, 28vw, 220px)",
                }}
              >
                <div className="absolute top-3 left-4 z-10">
                  <p
                    className="font-bold leading-tight"
                    style={{
                      color: style.dark ? "#ffffff" : "#1e1e1e",
                      fontSize: "clamp(0.75rem, 2.5vw, 1rem)",
                    }}
                  >
                    {doc.name}
                  </p>
                  <p
                    style={{
                      color: style.dark ? "#aaaaaa" : "#777777",
                      fontSize: "clamp(0.68rem, 2vw, 0.875rem)",
                      marginTop: "0.125rem",
                    }}
                  >
                    {doc.type}
                  </p>
                </div>

                <div
                  className="absolute bottom-2 left-3 font-bold leading-none select-none"
                  style={{
                    color: style.dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.07)",
                    fontSize: "clamp(30px, 9vw, 72px)",
                  }}
                >
                  {doc.num}
                </div>

                <div
                  className="absolute bottom-2 right-2 flex items-end justify-end"
                  style={{ width: style.imgW, height: style.imgH }}
                >
                  <img
                    src={style.img}
                    alt={doc.name}
                    className="object-contain"
                    style={{
                      maxHeight: "100%",
                      maxWidth: "100%",
                      // Blend the image background into the card background so
                      // any remaining background colour in the PNG is invisible.
                      mixBlendMode: style.dark ? "lighten" : "multiply",
                    }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <style>{`
        @media (min-width: 500px) {
          .docs-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
      `}</style>
    </section>
  )
}
