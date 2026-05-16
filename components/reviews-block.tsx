const reviews = [
  {
    name: "Артем Кудинов",
    text: "Переживал, что отправят в штурмовые части, но всё сделали как договаривались — служу в артиллерии. Спасибо за честность!",
    stars: 5,
  },
  {
    name: "Семён Туртуев",
    text: "Не было денег на дорогу, плюс проблемы с алиментами. Всё объяснили, помогли — теперь служу по контракту без долгов.",
    stars: 5,
  },
  {
    name: "Евгений Самойлов",
    text: "Очень хотел попасть в 810-ю бригаду морской пехоты, но боялся, что не получится. Всё организовали, мечта сбылась!",
    stars: 5,
  },
  {
    name: "Марк Туренко",
    text: "В моем регионе платили меньше, организация помогла уехать в другой город, оплатили дорогу. В итоге получил выплату, на которую рассчитывал.",
    stars: 5,
  },
  {
    name: "Максим Рудлер",
    text: "Не проходил срочную службу, переживал. Всё объяснили, помогли разобраться. Рад, что есть такие организации, которые работают честно.",
    stars: 5,
  },
  {
    name: "Евгений Цапленков",
    text: "Не доверял компаниям в интернете, но хотел в Африканский корпус. В итоге помогли поступить в более спокойные войска — не жалею.",
    stars: 5,
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1 mt-auto pt-6">
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="#f5a623"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  )
}

export function ReviewsBlock() {
  return (
    <section className="bg-white py-14 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2 className="text-3xl font-bold mb-10">
          <span className="text-[#c0392b]">Отзывы</span>{" "}
          <span className="text-[#1a1a1a]">людей, которым мы помогли</span>
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="flex flex-col bg-[#f0f2f5] rounded-2xl p-6"
            >
              <p className="text-[#1a1a1a] font-bold text-base mb-3">
                {review.name}
              </p>
              <p className="text-[#4a4a4a] text-sm leading-relaxed">
                {review.text}
              </p>
              <Stars count={review.stars} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
