export function DocumentsBlock() {
  const docs = [
    { num: "01", name: "Паспорт",                                                     type: "Оригинал", img: "/docs/passport.jpg",     dark: true  },
    { num: "02", name: "Военный билет",                                               type: "Оригинал", img: "/docs/military-id.jpg",  dark: false },
    { num: "03", name: "ИНН",                                                         type: "Копия",    img: "/docs/inn.jpg",          dark: true  },
    { num: "04", name: "Документ об образовании",                                     type: "Копия",    img: "/docs/diploma.jpg",      dark: false },
    { num: "05", name: "СНИЛС",                                                       type: "Копия",    img: "/docs/snils.jpg",        dark: true  },
    { num: "06", name: "Свидетельство о браке и о рождении детей (при наличии)",      type: "Копия",    img: "/docs/certificates.jpg", dark: false },
  ]

  return (
    <section
      className="bg-background"
      style={{
        paddingLeft: "clamp(0.75rem, 3vw, 4rem)",
        paddingRight: "clamp(0.75rem, 3vw, 4rem)",
        paddingTop: "clamp(2rem, 4vw, 4rem)",
        paddingBottom: "clamp(2rem, 4vw, 4rem)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <h2
          className="font-bold text-foreground text-balance"
          style={{
            fontSize: "clamp(1.3rem, 3vw, 2rem)",
            marginBottom: "clamp(0.5rem, 1vw, 0.75rem)",
          }}
        >
          Необходимые{" "}
          <span style={{ color: "#c0392b" }}>документы</span>{" "}
          для службы по контракту
        </h2>
        <p
          className="text-gray-500 leading-relaxed"
          style={{
            fontSize: "clamp(0.8rem, 1.2vw, 1rem)",
            marginBottom: "clamp(1.5rem, 3vw, 2.5rem)",
            maxWidth: "min(100%, 640px)",
          }}
        >
          Если у вас не хватает нужного документа или вы являетесь иностранным гражданином,
          обратитесь к нам, и мы подберем индивидуальное решение для вашей ситуации.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(200px, 100%), 1fr))",
            gap: "clamp(0.5rem, 1.5vw, 1rem)",
          }}
        >
          {docs.map((doc) => (
            <div
              key={doc.num}
              className="relative rounded-2xl overflow-hidden"
              style={{
                backgroundColor: doc.dark ? "#1e1e1e" : "#f0f2f5",
                minHeight: "clamp(140px, 18vw, 220px)",
              }}
            >
              <div className="absolute top-5 left-5 z-10">
                <p
                  className="font-bold leading-tight"
                  style={{
                    color: doc.dark ? "#ffffff" : "#1e1e1e",
                    fontSize: "clamp(0.8rem, 1.2vw, 1rem)",
                  }}
                >
                  {doc.name}
                </p>
                <p
                  style={{
                    color: doc.dark ? "#aaaaaa" : "#777777",
                    fontSize: "clamp(0.7rem, 1vw, 0.875rem)",
                    marginTop: "0.125rem",
                  }}
                >
                  {doc.type}
                </p>
              </div>

              <div
                className="absolute bottom-2 left-4 font-bold leading-none select-none"
                style={{
                  color: doc.dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.07)",
                  fontSize: "clamp(40px, 7vw, 72px)",
                }}
              >
                {doc.num}
              </div>

              <div className="absolute bottom-3 right-3 flex items-end justify-end" style={{ width: "45%", height: "70%" }}>
                <img
                  src={doc.img}
                  alt={doc.name}
                  className="object-contain drop-shadow-lg"
                  style={{ maxHeight: "100%", maxWidth: "100%" }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
