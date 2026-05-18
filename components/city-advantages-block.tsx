interface CityAdvantagesBlockProps {
  city: string
  slug: string
}

// Per-city image map
const CITY_IMAGES: Record<string, string> = {
  "moskva":               "/images/cities/moskva.jpg",
  "nijniy-novgorod":      "/images/cities/nijniy-novgorod.jpg",
  "krasnodar":            "/images/cities/krasnodar.jpg",
  "kazan":                "/images/cities/kazan.jpg",
  "ekaterinburg":         "/images/cities/ekaterinburg.jpg",
  "tyumen":               "/images/cities/tyumen.jpg",
  "sankt-peterburg":      "/images/cities/sankt-peterburg.jpg",
  "samara":               "/images/cities/samara.jpg",
  "ufa":                  "/images/cities/ufa.jpg",
  "volgograd":            "/images/cities/volgograd.jpg",
  "voronezh":             "/images/cities/voronezh.jpg",
  "chelyabinsk":          "/images/cities/chelyabinsk.jpg",
  "novosibirsk":          "/images/cities/novosibirsk.jpg",
  "rostov-na-donu":       "/images/cities/rostov-na-donu.jpg",
  "yaroslavl":            "/images/cities/yaroslavl.jpg",
  "saratov":              "/images/cities/saratov.jpg",
  "tula":                 "/images/cities/tula.jpg",
  "kaliningrad":          "/images/cities/kaliningrad.jpg",
  "ulyanovsk":            "/images/cities/ulyanovsk.jpg",
  "stavropol":            "/images/cities/stavropol.jpg",
  "murmansk":             "/images/cities/murmansk.jpg",
  "sochi":                "/images/cities/sochi.jpg",
  "sevastopol":           "/images/cities/sevastopol.jpg",
  "surgut":               "/images/cities/surgut.jpg",
  "perm":                 "/images/cities/perm.jpg",
}

function getCityImage(slug: string): string {
  return CITY_IMAGES[slug] ?? "/images/cities/moskva.jpg"
}

// Grammatical preposition form for Russian city names
const CITY_PREP: Record<string, string> = {
  "Москва":            "Москве",
  "Нижний Новгород":   "Нижнем Новгороде",
  "Краснодар":         "Краснодаре",
  "Казань":            "Казани",
  "Курск":             "Курске",
  "Белгород":          "Белгороде",
  "Екатеринбург":      "Екатеринбурге",
  "Тюмень":            "Тюмени",
  "Балашиха":          "Балашихе",
  "Санкт-Петербург":   "Санкт-Петербурге",
  "Самара":            "Самаре",
  "Уфа":               "Уфе",
  "Волгоград":         "Волгограде",
  "Воронеж":           "Воронеже",
  "Оренбург":          "Оренбурге",
  "Челябинск":         "Челябинске",
  "Новосибирск":       "Новосибирске",
  "Рязань":            "Рязани",
  "Брянск":            "Брянске",
  "Альметьевск":       "Альметьевске",
  "Архангельск":       "Архангельске",
  "Астрахань":         "Астрахани",
  "Видное":            "Видном",
  "Владимир":          "Владимире",
  "Волжский":          "Волжском",
  "Вологда":           "Вологде",
  "Зеленоград":        "Зеленограде",
  "Иваново":           "Иванове",
  "Ижевск":            "Ижевске",
  "Йошкар-Ола":        "Йошкар-Оле",
  "Калининград":       "Калининграде",
  "Калуга":            "Калуге",
  "Киров":             "Кирове",
  "Королев":           "Королеве",
  "Кострома":          "Костроме",
  "Красногорск":       "Красногорске",
  "Люберцы":           "Люберцах",
  "Магнитогорск":      "Магнитогорске",
  "Мурманск":          "Мурманске",
  "Мытищи":            "Мытищах",
  "Набережные Челны":  "Набережных Челнах",
  "Нальчик":           "Нальчике",
  "Нижнекамск":        "Нижнекамске",
  "Нижний Тагил":      "Нижнем Тагиле",
  "Новгород":          "Новгороде",
  "Новороссийск":      "Новороссийске",
  "Одинцово":          "Одинцово",
  "Орел":              "Орле",
  "Пенза":             "Пензе",
  "Череповец":         "Череповце",
  "Сочи":              "Сочи",
  "Серпухов":          "Серпухове",
  "Тамбов":            "Тамбове",
  "Чистополь":         "Чистополе",
  "Химки":             "Химках",
  "Саранск":           "Саранске",
  "Ульяновск":         "Ульяновске",
  "Ставрополь":        "Ставрополе",
  "Смоленск":          "Смоленске",
  "Старый Оскол":      "Старом Осколе",
  "Таганрог":          "Таганроге",
  "Подольск":          "Подольске",
  "Пушкино":           "Пушкино",
  "Тверь":             "Твери",
  "Севастополь":       "Севастополе",
  "Раменское":         "Раменском",
  "Тольятти":          "Тольятти",
  "Саратов":           "Саратове",
  "Ярославль":         "Ярославле",
  "Тула":              "Туле",
  "Сургут":            "Сургуте",
  "Пермь":             "Перми",
  "Чебоксары":         "Чебоксарах",
  "Ростов-на-Дону":    "Ростове-на-Дону",
  "Сыктывкар":         "Сыктывкаре",
  "Петрозаводск":      "Петрозаводске",
}

export function CityAdvantagesBlock({ city, slug }: CityAdvantagesBlockProps) {
  const cityPrep = CITY_PREP[city] ?? city
  const imgSrc = getCityImage(slug)

  return (
    <section
      style={{
        background: "#1a1a1a",
        width: "100%",
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "clamp(2.5rem, 5vw, 5rem) clamp(1rem, 4vw, 2.5rem)",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "clamp(2rem, 4vw, 4rem)",
          alignItems: "center",
        }}
        className="city-advantages-grid"
      >
        {/* Left: text */}
        <div>
          <h2
            style={{
              fontFamily: "var(--font-manrope), Manrope, sans-serif",
              fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
              fontWeight: 700,
              color: "#fff",
              lineHeight: 1.25,
              marginBottom: "clamp(1.25rem, 2.5vw, 2rem)",
            }}
          >
            <span style={{ color: "#c0392b" }}>Преимущества</span>{" "}
            подписания контракта в {cityPrep}:
          </h2>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1.25rem",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-inter), Inter, sans-serif",
                fontSize: "clamp(0.875rem, 1.2vw, 1rem)",
                color: "rgba(255,255,255,0.85)",
                lineHeight: 1.65,
                margin: 0,
              }}
            >
              Служба по контракту в {cityPrep} — это возможность для каждого,
              кто хочет построить карьеру в Вооружённых Силах РФ, получить
              стабильный доход и социальные гарантии. Подписать контракт в{" "}
              {cityPrep} можно через пункт отбора, где кандидаты проходят
              профессиональный отбор и медицинское освидетельствование.
            </p>

            <p
              style={{
                fontFamily: "var(--font-inter), Inter, sans-serif",
                fontSize: "clamp(0.875rem, 1.2vw, 1rem)",
                color: "rgba(255,255,255,0.85)",
                lineHeight: 1.65,
                margin: 0,
              }}
            >
              Одним из ключевых преимуществ является заключение контракта с
              возможностью участия в СВО на льготных условиях.
              Военнослужащие получают высокую зарплату, страховку,
              социальные льготы и поддержку для их семей. Подписание
              контракта даёт право на дополнительные выплаты, льготную
              ипотеку и бесплатное медицинское обслуживание.
            </p>

            <p
              style={{
                fontFamily: "var(--font-inter), Inter, sans-serif",
                fontSize: "clamp(0.875rem, 1.2vw, 1rem)",
                color: "rgba(255,255,255,0.85)",
                lineHeight: 1.65,
                margin: 0,
              }}
            >
              Если вы хотите оформить контракт на СВО, пункт отбора в{" "}
              {cityPrep} поможет вам подготовить все документы и пройти
              необходимые процедуры. Служба по контракту в {cityPrep} —
              это уверенность в завтрашнем дне и достойное будущее!
            </p>
          </div>
        </div>

        {/* Right: city photo */}
        <div
          style={{
            borderRadius: "clamp(0.5rem, 1vw, 0.75rem)",
            overflow: "hidden",
            aspectRatio: "4/3",
            width: "100%",
          }}
        >
          <img
            src={imgSrc}
            alt={`Вид города ${city}`}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .city-advantages-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
