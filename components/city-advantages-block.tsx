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
  "kursk":                "/images/cities/kursk.jpg",
  "belgorod":             "/images/cities/belgorod.jpg",
  "ekaterinburg":         "/images/cities/ekaterinburg.jpg",
  "tyumen":               "/images/cities/tyumen.jpg",
  "balashiha":            "/images/cities/balashiha.jpg",
  "sankt-peterburg":      "/images/cities/sankt-peterburg.jpg",
  "samara":               "/images/cities/samara.jpg",
  "ufa":                  "/images/cities/ufa.jpg",
  "volgograd":            "/images/cities/volgograd.jpg",
  "voronezh":             "/images/cities/voronezh.jpg",
  "orenburg":             "/images/cities/orenburg.jpg",
  "chelyabinsk":          "/images/cities/chelyabinsk.jpg",
  "novosibirsk":          "/images/cities/novosibirsk.jpg",
  "ryazan":               "/images/cities/ryazan.jpg",
  "bryansk":              "/images/cities/bryansk.jpg",
  "almetevsk":            "/images/cities/almetevsk.jpg",
  "arhangelsk":           "/images/cities/arhangelsk.jpg",
  "astrahan":             "/images/cities/astrahan.jpg",
  "vidnoe":               "/images/cities/vidnoe.jpg",
  "vladimir":             "/images/cities/vladimir.jpg",
  "volzhskiy":            "/images/cities/volzhskiy.jpg",
  "vologda":              "/images/cities/vologda.jpg",
  "zelenograd":           "/images/cities/zelenograd.jpg",
  "ivanovo":              "/images/cities/ivanovo.jpg",
  "izhevsk":              "/images/cities/izhevsk.jpg",
  "yoshkar-ola":          "/images/cities/yoshkar-ola.jpg",
  "kaliningrad":          "/images/cities/kaliningrad.jpg",
  "kaluga":               "/images/cities/kaluga.jpg",
  "kirov":                "/images/cities/kirov.jpg",
  "korolev":              "/images/cities/korolev.jpg",
  "kostroma":             "/images/cities/kostroma.jpg",
  "krasnogorsk":          "/images/cities/krasnogorsk.jpg",
  "lubertsy":             "/images/cities/lubertsy.jpg",
  "magnitogorsk":         "/images/cities/magnitogorsk.jpg",
  "murmansk":             "/images/cities/murmansk.jpg",
  "mytishchi":            "/images/cities/mytishchi.jpg",
  "naberezhnye-chelny":   "/images/cities/naberezhnye-chelny.jpg",
  "nalchik":              "/images/cities/nalchik.jpg",
  "nizhnekamsk":          "/images/cities/nizhnekamsk.jpg",
  "nizhniy-tagil":        "/images/cities/nizhniy-tagil.jpg",
  "novgorod":             "/images/cities/novgorod.jpg",
  "novorossiysk":         "/images/cities/novorossiysk.jpg",
  "odintsovo":            "/images/cities/odintsovo.jpg",
  "orel":                 "/images/cities/orel.jpg",
  "penza":                "/images/cities/penza.jpg",
  "cherepovets":          "/images/cities/cherepovets.jpg",
  "sochi":                "/images/cities/sochi.jpg",
  "serpuhov":             "/images/cities/serpuhov.jpg",
  "tambov":               "/images/cities/tambov.jpg",
  "chistopol":            "/images/cities/chistopol.jpg",
  "himki":                "/images/cities/himki.jpg",
  "saransk":              "/images/cities/saransk.jpg",
  "ulyanovsk":            "/images/cities/ulyanovsk.jpg",
  "stavropol":            "/images/cities/stavropol.jpg",
  "smolensk":             "/images/cities/smolensk.jpg",
  "staryy-oskol":         "/images/cities/staryy-oskol.jpg",
  "taganrog":             "/images/cities/taganrog.jpg",
  "podolsk":              "/images/cities/podolsk.jpg",
  "pushkino":             "/images/cities/pushkino.jpg",
  "tver":                 "/images/cities/tver.jpg",
  "sevastopol":           "/images/cities/sevastopol.jpg",
  "ramenskoe":            "/images/cities/ramenskoe.jpg",
  "tolyatti":             "/images/cities/tolyatti.jpg",
  "saratov":              "/images/cities/saratov.jpg",
  "yaroslavl":            "/images/cities/yaroslavl.jpg",
  "tula":                 "/images/cities/tula.jpg",
  "surgut":               "/images/cities/surgut.jpg",
  "perm":                 "/images/cities/perm.jpg",
  "cheboksary":           "/images/cities/cheboksary.jpg",
  "rostov-na-donu":       "/images/cities/rostov-na-donu.jpg",
  "syktyvkar":            "/images/cities/syktyvkar.jpg",
  "petrozavodsk":         "/images/cities/petrozavodsk.jpg",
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
            className="capture-heading"
            style={{
              fontFamily: "'Capture it', sans-serif",
              fontSize: "clamp(1.6rem, 3.5vw, 2.5rem)",
              fontWeight: 400,
              color: "#fff",
              lineHeight: 1.25,
              marginBottom: "clamp(1.25rem, 2.5vw, 2rem)",
            }}
          >
            <span style={{ color: "#4d675a" }}>Преимущества</span>{" "}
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
