"use client"

import { useState } from "react"

const tab1Items = [
  { num: 1,  title: "Статус ветерана\nбоевых действий",        desc: "Соответствующие льготы, включая ежемесячную доплату к денежному довольствию." },
  { num: 2,  title: "Отсрочка по платежам\nза аренду имущества", desc: "На срок мобилизации и дополнительно 90 дней (в случае лечения срок может быть продлен)." },
  { num: 3,  title: "Оплачиваемый\nотпуск",                     desc: "Двухнедельный оплачиваемый отпуск не реже 1 раза в 6 месяцев, а также дополнительный отпуск 15 суток ежегодно." },
  { num: 4,  title: "Кредитные\nи налоговые каникулы",          desc: "Срок кредитных каникул равен сроку службы + 30 дополнительных дней после окончания службы." },
  { num: 5,  title: "Лечение и санаторий\n— бесплатно",         desc: "Бесплатное обследование, реабилитация и санаторно-курортное лечение. Скидка в 50% от стоимости путевки для членов семьи." },
  { num: 6,  title: "Военная\nпенсия",                          desc: "Год службы в зоне СВО засчитывается с коэффициентом 1,5." },
  { num: 7,  title: "Страхование жизни\nи здоровья",            desc: "Бесплатное страхование жизни и здоровья за счет федерального бюджета." },
  { num: 8,  title: "Накопительно-ипотечная\nсистема",          desc: "Возможность приобрести жильё за счет Минобороны через накопительно-ипотечную систему (через 3 года службы)." },
  { num: 9,  title: "Бесплатная\nпомощь психолога",             desc: "Предоставляется для поддержки психоэмоционального состояния и преодоления стресса." },
]

const tab2Items = [
  { num: 10, title: "Льготы\nна образование детей",             desc: "Детский сад вне очереди, бесплатное питание в детском саду, школе, бесплатная продленка, бесплатное обучение в колледже и т. д." },
  { num: 11, title: "Бюджетные места для обучения\nдетей в вузах", desc: "Дети раненых и погибших могут поступить без вступительных испытаний." },
  { num: 12, title: "Бесплатный отдых\nв лагерях для детей",   desc: "Для этого необходимо заполнить заявку на сайте центра «Ял»." },
  { num: 13, title: "Бесплатный проезд\nна транспорте",         desc: "Льгота предоставляется детям от 8 до 18 лет на все виды общественного транспорта." },
  { num: 14, title: "Подарки\nноворожденным",                   desc: "Подарочные комплекты детских принадлежностей всем семьям с новорожденными." },
  { num: 15, title: "Путевки в организации\nотдыха",            desc: "Один раз в год предоставляются путевки на лечение по себестоимости семьям с детьми от 7 до 17 лет (включительно)." },
]

export function BenefitsBlock() {
  const [activeTab, setActiveTab] = useState(0)
  const items = activeTab === 0 ? tab1Items : tab2Items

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
          className="font-bold leading-tight text-balance"
          style={{
            fontSize: "clamp(1.2rem, 4vw, 2rem)",
            marginBottom: "clamp(1rem, 3vw, 2.5rem)",
          }}
        >
          <span style={{ color: "#c0392b" }}>Льготы участникам СВО и гарантии</span>{" "}
          <span className="text-foreground">от государства</span>
        </h2>

        {/* Tabs */}
        <div style={{ marginBottom: "clamp(1rem, 2.5vw, 2.5rem)", display: "flex" }}>
          {["Льготы военнослужащим СВО", "Льготы семьям СВО"].map((label, i) => (
            <button
              key={label}
              onClick={() => setActiveTab(i)}
              style={{
                flex: 1,
                paddingBottom: "0.75rem",
                paddingTop: "0.5rem",
                fontSize: "clamp(0.72rem, 2.5vw, 0.875rem)",
                fontWeight: "normal",
                color: activeTab === i ? "#c0392b" : "#1a1a1a",
                borderBottom: activeTab === i ? "2px solid #c0392b" : "2px solid #d0d0d0",
                transition: "color 0.2s, border-color 0.2s",
                minHeight: 44,
                background: "none",
                border: "none",
                borderBottom: activeTab === i ? "2px solid #c0392b" : "2px solid #d0d0d0",
                cursor: "pointer",
                textAlign: "center",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Items — 1 col on mobile, 2 from 420px, 3 from 700px */}
        <div
          className="benefits-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "clamp(1rem, 3vw, 2rem) clamp(1.5rem, 3vw, 3rem)",
          }}
        >
          {items.map((item) => (
            <div key={item.num}>
              <div
                className="inline-flex items-center justify-center font-bold"
                style={{
                  backgroundColor: "#1e1e1e",
                  color: "#c0392b",
                  borderRadius: "4px",
                  width: "clamp(26px, 5vw, 36px)",
                  height: "clamp(26px, 5vw, 36px)",
                  fontSize: "clamp(0.7rem, 2vw, 0.875rem)",
                  marginBottom: "clamp(0.4rem, 1vw, 0.75rem)",
                  flexShrink: 0,
                }}
              >
                {item.num}
              </div>
              <h3
                className="font-bold text-foreground leading-snug whitespace-pre-line"
                style={{ fontSize: "clamp(0.82rem, 2.5vw, 0.9375rem)", marginBottom: "0.375rem" }}
              >
                {item.title}
              </h3>
              <p className="leading-relaxed" style={{ color: "#555555", fontSize: "clamp(0.75rem, 2vw, 0.875rem)" }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (min-width: 420px) {
          .benefits-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (min-width: 700px) {
          .benefits-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
      `}</style>
    </section>
  )
}
