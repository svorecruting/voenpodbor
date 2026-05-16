export function DocumentsBlock() {
  const docs = [
    { num: "01", name: "Паспорт",                                                type: "Оригинал", img: "/docs/passport.png",     dark: true,  imgH: "72%", imgW: "55%" },
    { num: "02", name: "Военный билет",                                          type: "Оригинал", img: "/docs/military-id.png",  dark: false, imgH: "72%", imgW: "55%" },
    { num: "03", name: "ИНН",                                                    type: "Копия",    img: "/docs/inn.png",          dark: true,  imgH: "70%", imgW: "60%" },
    { num: "04", name: "Документ об образовании",                                type: "Копия",    img: "/docs/diploma.png",      dark: false, imgH: "78%", imgW: "65%" },
    { num: "05", name: "СНИЛС",                                                  type: "Копия",    img: "/docs/snils.png",        dark: true,  imgH: "50%", imgW: "65%" },
    { num: "06", name: "Свидетельство о браке и о рождении детей (при наличии)", type: "Копия",    img: "/docs/certificates.png", dark: false, imgH: "80%", imgW: "52%" },
  ]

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
          className="font-bold text-foreground text-balance"
          style={{
            fontSize: "clamp(1.2rem, 4vw, 2rem)",
            marginBottom: "clamp(0.4rem, 1vw, 0.75rem)",
          }}
        >
          Необходимые{" "}
          <span style={{ color: "#c0392b" }}>документы</span>{" "}
          для службы по контракту
        </h2>
        <p
          className="text-gray-500 leading-relaxed"
          style={{
            fontSize: "clamp(0.78rem, 2.2vw, 1rem)",
            marginBottom: "clamp(1.25rem, 3vw, 2.5rem)",
            maxWidth: "min(100%, 640px)",
          }}
        >
          Если у вас не хватает нужного документа или вы являетесь иностранным гражданином,
          обратитесь к нам, и мы подберем индивидуальное решение для вашей ситуации.
        </p>

        {/* 2 cols on mobile, 3 from 500px, auto-fit for wider */}
        <div
          className="docs-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "clamp(0.5rem, 2vw, 1rem)",
          }}
        >
          {docs.map((doc) => (
            <div
              key={doc.num}
              className="relative rounded-2xl overflow-hidden"
              style={{
                backgroundColor: doc.dark ? "#1e1e1e" : "#f0f2f5",
                minHeight: "clamp(120px, 28vw, 220px)",
              }}
            >
              <div className="absolute top-3 left-4 z-10">
                <p
                  className="font-bold leading-tight"
                  style={{
                    color: doc.dark ? "#ffffff" : "#1e1e1e",
                    fontSize: "clamp(0.75rem, 2.5vw, 1rem)",
                  }}
                >
                  {doc.name}
                </p>
                <p
                  style={{
                    color: doc.dark ? "#aaaaaa" : "#777777",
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
                  color: doc.dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.07)",
                  fontSize: "clamp(30px, 9vw, 72px)",
                }}
              >
                {doc.num}
              </div>

              <div
                className="absolute bottom-2 right-2 flex items-end justify-end"
                style={{ width: doc.imgW, height: doc.imgH }}
              >
                <img
                  src={doc.img}
                  alt={doc.name}
                  className="object-contain drop-shadow-md"
                  style={{ maxHeight: "100%", maxWidth: "100%" }}
                />
              </div>
            </div>
          ))}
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
