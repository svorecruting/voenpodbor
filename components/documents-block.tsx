export function DocumentsBlock() {
  const docs = [
    {
      num: "01",
      name: "Паспорт",
      type: "Оригинал",
      img: "/docs/passport.jpg",
      dark: true,
    },
    {
      num: "02",
      name: "Военный билет",
      type: "Оригинал",
      img: "/docs/military-id.jpg",
      dark: false,
    },
    {
      num: "03",
      name: "ИНН",
      type: "Копия",
      img: "/docs/inn.jpg",
      dark: true,
    },
    {
      num: "04",
      name: "Документ об образовании",
      type: "Копия",
      img: "/docs/diploma.jpg",
      dark: false,
    },
    {
      num: "05",
      name: "СНИЛС",
      type: "Копия",
      img: "/docs/snils.jpg",
      dark: true,
    },
    {
      num: "06",
      name: "Свидетельство о браке и о рождении детей (при наличии)",
      type: "Копия",
      img: "/docs/certificates.jpg",
      dark: false,
    },
  ]

  return (
    <section className="py-16 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-foreground mb-3">
          Необходимые{" "}
          <span style={{ color: "#c0392b" }}>документы</span>{" "}
          для службы по контракту
        </h2>
        <p className="text-gray-500 text-base mb-10 max-w-2xl leading-relaxed">
          Если у вас не хватает нужного документа или вы являетесь иностранным гражданином,
          обратитесь к нам, и мы подберем индивидуальное решение для вашей ситуации.
        </p>

        {/* Grid */}
        <div className="grid grid-cols-3 gap-4">
          {docs.map((doc) => (
            <div
              key={doc.num}
              className="relative rounded-2xl overflow-hidden"
              style={{
                backgroundColor: doc.dark ? "#1e1e1e" : "#f0f2f5",
                minHeight: "200px",
              }}
            >
              {/* Text top-left */}
              <div className="absolute top-5 left-5 z-10">
                <p
                  className="font-bold text-base leading-tight"
                  style={{ color: doc.dark ? "#ffffff" : "#1e1e1e" }}
                >
                  {doc.name}
                </p>
                <p
                  className="text-sm mt-0.5"
                  style={{ color: doc.dark ? "#aaaaaa" : "#777777" }}
                >
                  {doc.type}
                </p>
              </div>

              {/* Large faded number bottom-left */}
              <div
                className="absolute bottom-2 left-4 text-7xl font-bold leading-none select-none"
                style={{
                  color: doc.dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.07)",
                  fontSize: "72px",
                }}
              >
                {doc.num}
              </div>

              {/* Document image bottom-right */}
              <div className="absolute bottom-3 right-3 w-36 h-40 flex items-end justify-end">
                <img
                  src={doc.img}
                  alt={doc.name}
                  className="object-contain drop-shadow-lg"
                  style={{ maxHeight: "160px", maxWidth: "140px" }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
