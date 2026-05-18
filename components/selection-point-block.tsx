"use client"

import { MapPin } from "lucide-react"

const CITY_PREP: Record<string, string> = {
  "Москва": "Москве",
  "Нижний Новгород": "Нижнем Новгороде",
  "Краснодар": "Краснодаре",
  "Казань": "Казани",
  "Курск": "Курске",
  "Белгород": "Белгороде",
  "Екатеринбург": "Екатеринбурге",
  "Тюмень": "Тюмени",
  "Балашиха": "Балашихе",
  "Санкт-Петербург": "Санкт-Петербурге",
  "Самара": "Самаре",
  "Уфа": "Уфе",
  "Волгоград": "Волгограде",
  "Воронеж": "Воронеже",
  "Оренбург": "Оренбурге",
  "Челябинск": "Челябинске",
  "Новосибирск": "Новосибирске",
  "Рязань": "Рязани",
  "Брянск": "Брянске",
  "Альметьевск": "Альметьевске",
  "Архангельск": "Архангельске",
  "Астрахань": "Астрахани",
  "Видное": "Видном",
  "Владимир": "Владимире",
  "Волжский": "Волжском",
  "Вологда": "Вологде",
  "Зеленоград": "Зеленограде",
  "Иваново": "Иваново",
  "Ижевск": "Ижевске",
  "Йошкар-Ола": "Йошкар-Оле",
  "Калининград": "Калининграде",
  "Калуга": "Калуге",
  "Киров": "Кирове",
  "Королев": "Королеве",
  "Кострома": "Костроме",
  "Красногорск": "Красногорске",
  "Люберцы": "Люберцах",
  "Магнитогорск": "Магнитогорске",
  "Мурманск": "Мурманске",
  "Мытищи": "Мытищах",
  "Набережные Челны": "Набережных Челнах",
  "Нальчик": "Нальчике",
  "Нижнекамск": "Нижнекамске",
  "Нижний Тагил": "Нижнем Тагиле",
  "Новгород": "Новгороде",
  "Новороссийск": "Новороссийске",
  "Одинцово": "Одинцово",
  "Орел": "Орле",
  "Пенза": "Пензе",
  "Череповец": "Череповце",
  "Сочи": "Сочи",
  "Серпухов": "Серпухове",
  "Тамбов": "Тамбове",
  "Чистополь": "Чистополе",
  "Химки": "Химках",
  "Саранск": "Саранске",
  "Ульяновск": "Ульяновске",
  "Ставрополь": "Ставрополе",
  "Смоленск": "Смоленске",
  "Старый Оскол": "Старом Осколе",
  "Таганрог": "Таганроге",
  "Подольск": "Подольске",
  "Пушкино": "Пушкино",
  "Тверь": "Твери",
  "Севастополь": "Севастополе",
  "Раменское": "Раменском",
  "Тольятти": "Тольятти",
  "Саратов": "Саратове",
  "Ярославль": "Ярославле",
  "Тула": "Туле",
  "Сургут": "Сургуте",
  "Пермь": "Перми",
  "Чебоксары": "Чебоксарах",
  "Ростов-на-Дону": "Ростове-на-Дону",
  "Сыктывкар": "Сыктывкаре",
  "Петрозаводск": "Петрозаводске",
}

interface SelectionPointBlockProps {
  city?: string
  address?: string
  mapsQuery?: string
  mapsEmbed?: string
}

export function SelectionPointBlock({
  city = "Москва",
  address = "г. Москва, ул. Яблочкова, 5, стр. 1",
  mapsQuery = "г.+Москва,+ул.+Яблочкова,+5,+стр.+1",
  mapsEmbed = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2241.6!2d37.5897!3d55.8071!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46b536b1c1f0e14f%3A0x8c9c4c9b2c4b4c4c!2z0YPQuy4g0K_QsdC70L7Rh9C60L7QstCwLCA1LCDQnNC-0YHQutCy0LAsINCg0L7RgdGB0LjRjw!5e0!3m2!1sru!2sru!4v1234567890",
}: SelectionPointBlockProps) {
  const cityPrep = CITY_PREP[city] ?? city

  return (
    <section
      style={{
        backgroundColor: "#fff",
        padding: "clamp(2.5rem, 5vw, 4rem) 0",
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 clamp(1rem, 4vw, 2.5rem)",
        }}
      >
        {/* Heading */}
        <h2
          style={{
            fontFamily: "var(--font-manrope), Manrope, sans-serif",
            fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
            fontWeight: 700,
            color: "#1a1a1a",
            marginBottom: "clamp(1.5rem, 3vw, 2.5rem)",
            lineHeight: 1.2,
          }}
        >
          Адрес пункта отбора в {cityPrep}
        </h2>

        {/* Map + address */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: "clamp(1.5rem, 3vw, 2.5rem)",
            alignItems: "stretch",
            flexWrap: "wrap",
          }}
        >
          {/* Map iframe */}
          <div
            style={{
              flex: "1 1 480px",
              borderRadius: "1rem",
              overflow: "hidden",
              minHeight: "clamp(280px, 35vw, 420px)",
              boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
            }}
          >
            <iframe
              title={`Карта пункта отбора в ${city}`}
              src={`https://maps.google.com/maps?q=${mapsQuery}&output=embed&hl=ru&z=16`}
              width="100%"
              height="100%"
              style={{ border: 0, display: "block", minHeight: "clamp(280px, 35vw, 420px)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Address card */}
          <div
            style={{
              flex: "0 1 320px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: "1.25rem",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "0.875rem",
                padding: "clamp(1.25rem, 2.5vw, 1.75rem)",
                borderRadius: "1rem",
                border: "1.5px solid #e8e8e8",
                backgroundColor: "#fafafa",
              }}
            >
              <div
                style={{
                  flexShrink: 0,
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  backgroundColor: "#c0392b",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginTop: 2,
                }}
              >
                <MapPin size={20} color="#fff" strokeWidth={2.5} />
              </div>
              <div>
                <p
                  style={{
                    fontFamily: "var(--font-manrope), Manrope, sans-serif",
                    fontSize: "clamp(0.75rem, 1vw, 0.875rem)",
                    fontWeight: 600,
                    color: "#888",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    marginBottom: "0.375rem",
                  }}
                >
                  Пункт отбора
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-manrope), Manrope, sans-serif",
                    fontSize: "clamp(0.95rem, 1.4vw, 1.125rem)",
                    fontWeight: 700,
                    color: "#1a1a1a",
                    lineHeight: 1.4,
                  }}
                >
                  {address}
                </p>
              </div>
            </div>

            <a
              href={`https://maps.google.com/?q=${mapsQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
                padding: "0.875rem 1.5rem",
                borderRadius: "0.75rem",
                backgroundColor: "#c0392b",
                color: "#fff",
                fontFamily: "var(--font-manrope), Manrope, sans-serif",
                fontSize: "clamp(0.8rem, 1.1vw, 0.9375rem)",
                fontWeight: 700,
                textDecoration: "none",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#a93226")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#c0392b")}
            >
              <MapPin size={16} />
              Открыть в Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
