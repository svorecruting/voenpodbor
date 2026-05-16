export function AboutBlock() {
  const stats = [
    { value: "2022", label: "начала работы\nорганизации" },
    { value: "11", label: "городов, с которыми\nмы сотрудничаем" },
    { value: "1000+", label: "доверились нам\nв подборе" },
    { value: "15+", label: "войск, которые мы\nотправляем" },
    { value: "99 %", label: "Кандидатов\nрекомендуют нас" },
  ]

  return (
    <section className="bg-white py-14">
      <div className="max-w-6xl mx-auto px-6">
        {/* Top: two columns */}
        <div className="flex flex-col lg:flex-row gap-10 items-start mb-10">
          {/* Left content */}
          <div className="flex-1 min-w-0">
            <h2 className="text-4xl font-bold text-foreground mb-5 leading-tight">
              О нашей{" "}
              <span style={{ color: "#c0392b" }}>организации</span>
            </h2>

            <p className="text-[15px] text-gray-700 leading-relaxed mb-5">
              Наша организация оказывает помощь в поступлении на контрактную
              службу, обеспечивая вам <strong>максимальные выплаты</strong> и
              возможность попасть в нужные войска или выбрать специализацию по
              вашим навыкам.
            </p>

            <ul className="space-y-3 mb-5">
              <li className="flex items-start gap-2 text-[15px] text-gray-700 leading-relaxed">
                <span
                  className="mt-1 shrink-0 text-base"
                  style={{ color: "#c0392b" }}
                >
                  ◆
                </span>
                <span>
                  <strong>Подбор лучшего варианта</strong> – мы подскажем,
                  где выплаты выше и какие условия наиболее выгодные.
                </span>
              </li>
              <li className="flex items-start gap-2 text-[15px] text-gray-700 leading-relaxed">
                <span
                  className="mt-1 shrink-0 text-base"
                  style={{ color: "#c0392b" }}
                >
                  ◆
                </span>
                <span>
                  <strong>Полное сопровождение</strong> – профессиональные
                  кураторы помогут вам на каждом этапе до подписания контракта.
                </span>
              </li>
              <li className="flex items-start gap-2 text-[15px] text-gray-700 leading-relaxed">
                <span
                  className="mt-1 shrink-0 text-base"
                  style={{ color: "#c0392b" }}
                >
                  ◆
                </span>
                <span>
                  <strong>Организация поездки</strong> – мы купим билеты,
                  обеспечим проживание и всё необходимое для комфортного
                  прибытия в нужный город.
                </span>
              </li>
            </ul>

            <p className="text-[15px] text-gray-700 leading-relaxed">
              С нами вы получите <strong>лучшие условия</strong> и полную
              поддержку на пути к контракту!
            </p>
          </div>

          {/* Right photo */}
          <div className="lg:w-[480px] shrink-0">
            <img
              src="/soldiers-apc.jpg"
              alt="Военнослужащие на бронетехнике"
              className="w-full h-[360px] object-cover rounded-2xl"
            />
          </div>
        </div>

        {/* Stats bar */}
        <div
          className="rounded-2xl px-8 py-6"
          style={{ backgroundColor: "#f0f2f5" }}
        >
          <div className="flex flex-col sm:flex-row items-stretch divide-y sm:divide-y-0 sm:divide-x divide-gray-300">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="flex-1 flex flex-col items-center justify-center text-center py-4 sm:py-0 px-4"
              >
                <span
                  className="text-3xl font-bold mb-1"
                  style={{ color: "#c0392b" }}
                >
                  {stat.value}
                </span>
                <span className="text-sm text-gray-500 leading-snug whitespace-pre-line">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
