"use client"

import { useState } from "react"

const tab1Items = [
  {
    num: 1,
    title: "Статус ветерана\nбоевых действий",
    desc: "Соответствующие льготы, включая ежемесячную доплату к денежному довольствию.",
  },
  {
    num: 2,
    title: "Отсрочка по платежам\nза аренду имущества",
    desc: "На срок мобилизации и дополнительно 90 дней (в случае лечения срок может быть продлен).",
  },
  {
    num: 3,
    title: "Оплачиваемый\nотпуск",
    desc: "Двухнедельный оплачиваемый отпуск не реже 1 раза в 6 месяцев, а также дополнительный отпуск 15 суток ежегодно.",
  },
  {
    num: 4,
    title: "Кредитные\nи налоговые каникулы",
    desc: "Срок кредитных каникул равен сроку службы + 30 дополнительных дней после окончания службы.",
  },
  {
    num: 5,
    title: "Лечение и санаторий\n— бесплатно",
    desc: "Бесплатное обследование, реабилитация и санаторно-курортное лечение. Скидка в 50% от стоимости путевки для членов семьи.",
  },
  {
    num: 6,
    title: "Военная\nпенсия",
    desc: "Год службы в зоне СВО засчитывается с коэффициентом 1,5. Также боевые выплаты и повышенные компенсации ускоряют и увеличивает пенсионное обеспечение.",
  },
  {
    num: 7,
    title: "Страхование жизни\nи здоровья",
    desc: "Бесплатное страхование жизни и здоровья за счет федерального бюджета.",
  },
  {
    num: 8,
    title: "Накопительно-ипотечная\nсистема",
    desc: "Возможность приобрести жильё за счет Минобороны России через накопительно-ипотечную систему (через 3 года службы).",
  },
  {
    num: 9,
    title: "Бесплатная\nпомощь психолога",
    desc: "Предоставляется для поддержки психоэмоционального состояния и преодоления стресса, обеспечивая необходимую психологическую поддержку во время службы и после нее.",
  },
]

const tab2Items = [
  {
    num: 10,
    title: "Льготы\nна образование детей",
    desc: "Детский сад вне очереди, бесплатное питание в детском саду, школе, бесплатная продленка, бесплатное обучение в колледже и т. д.",
  },
  {
    num: 11,
    title: "Бюджетные места для обучения\nдетей в вузах",
    desc: "Дети раненых и погибших могут поступить без вступительных испытаний.",
  },
  {
    num: 12,
    title: "Бесплатный отдых\nв лагерях для детей",
    desc: "Для этого необходимо заполнить заявку на сайте центра «Ял». Ребенок отправится в лагерь после проверки данных.",
  },
  {
    num: 13,
    title: "Бесплатный проезд\nна транспорте",
    desc: "Льгота предоставляется детям от 8 до 18 лет (включительно) на все виды общественного транспорта (трамвай, троллейбус, автобус, метро).",
  },
  {
    num: 14,
    title: "Подарки\nноворожденным",
    desc: "Подарочные комплекты детских принадлежностей всем семьям с новорожденными.",
  },
  {
    num: 15,
    title: "Путевки в организации\nотдыха",
    desc: "Один раз в год предоставляются путевки на лечение по себестоимости семьям с детьми от 7 до 17 лет (включительно).",
  },
]

export function BenefitsBlock() {
  const [activeTab, setActiveTab] = useState(0)

  const items = activeTab === 0 ? tab1Items : tab2Items

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl font-bold mb-8 leading-tight">
          <span style={{ color: "#c0392b" }}>Льготы участникам СВО и гарантии</span>{" "}
          <span className="text-foreground">от государства</span>
        </h2>

        {/* Tabs */}
        <div className="mb-10">
          <div className="flex">
            <button
              onClick={() => setActiveTab(0)}
              className="flex-1 pb-3 text-center text-sm font-normal transition-colors min-h-[44px]"
              style={{
                color: activeTab === 0 ? "#c0392b" : "#1a1a1a",
                borderBottom: activeTab === 0 ? "2px solid #c0392b" : "2px solid #1a1a1a",
              }}
            >
              Льготы военнослужащим СВО
            </button>
            <button
              onClick={() => setActiveTab(1)}
              className="flex-1 pb-3 text-center text-sm font-normal transition-colors min-h-[44px]"
              style={{
                color: activeTab === 1 ? "#c0392b" : "#1a1a1a",
                borderBottom: activeTab === 1 ? "2px solid #c0392b" : "2px solid #1a1a1a",
              }}
            >
              Льготы семьям СВО
            </button>
          </div>
        </div>

        {/* Items grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-12 gap-y-8">
          {items.map((item) => (
            <div key={item.num}>
              {/* Number badge */}
              <div
                className="inline-flex items-center justify-center w-9 h-9 mb-4 text-base font-bold"
                style={{
                  backgroundColor: "#1e1e1e",
                  color: "#c0392b",
                  borderRadius: "4px",
                  minWidth: "36px",
                  minHeight: "36px",
                }}
              >
                {item.num}
              </div>

              {/* Title */}
              <h3 className="text-base font-bold mb-2 text-foreground leading-snug whitespace-pre-line">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-sm leading-relaxed" style={{ color: "#555555" }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
