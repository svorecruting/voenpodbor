"use client"

import { useState } from "react"
import Image from "next/image"

type RadioQuestion = {
  type: "radio"
  id: number
  question: string
  tip: string
  options: string[]
  fullWidthLast?: boolean
}

type CheckboxQuestion = {
  type: "checkbox"
  id: number
  question: string
  tip: string
  options: string[]
}

type SliderQuestion = {
  type: "slider"
  id: number
  question: string
  tip: string
  min: number
  max: number
}

type ContactQuestion = {
  type: "contact"
  id: number
  question: string
  tip: string
}

type Question = RadioQuestion | CheckboxQuestion | SliderQuestion | ContactQuestion

const QUESTIONS: Question[] = [
  {
    type: "radio",
    id: 1,
    question: "1. Служили ли вы в армии?",
    tip: "Этот вопрос помогает нам понять ваш опыт и подготовку.",
    options: [
      "Срочная служба",
      "Не служил",
      "Контрактная служба (до СВО)",
      "Контрактная служба (был на СВО)",
    ],
  },
  {
    type: "slider",
    id: 2,
    question: "Сколько вам лет?",
    tip: "В зависимости от возраста могут быть разные условия и требования",
    min: 18,
    max: 64,
  },
  {
    type: "radio",
    id: 3,
    question: "3. Есть ли проблемы со здоровьем?",
    tip: "Важно понять, сможете ли вы пройти медкомиссию — некоторые заболевания могут помешать службе. Пишите откровенно, чтобы мы подобрали для вас подходящие войска, специализацию и город",
    options: [
      "Проблем со здоровьем нет",
      "Есть небольшие проблемы со здоровьем",
      "Есть проблемы со здоровьем, но хочу с ними служить",
      "Есть гепатит",
      "ВИЧ",
      "Затрудняюсь ответить",
      "Свой вариант ответа",
    ],
    fullWidthLast: true,
  },
  {
    type: "checkbox",
    id: 4,
    question: "4. Какие предпочтения у вас к войскам?",
    tip: "Этот вопрос помогает подобрать для вас наиболее подходящую военную специальность, учитывая ваши навыки и интересы.",
    options: [
      "Готов пойти в любые виды войск",
      "Ищу более безопасные варианты",
      "Хочу в ВДВ",
      "Хочу в РЭБ",
      "Хочу в артиллерию",
      "Хочу в морпехи (810 бригада)",
      "Хочу оператором БПЛА",
      "Хочу в Африканский корпус",
      "Хочу в мотострелковый полк",
      "Хочу водителем С, D, E",
    ],
  },
  {
    type: "contact",
    id: 5,
    question: "Отлично! Остался последний шаг",
    tip: "Я уже готовлю решение для вас, вам остается только оставить свои контакты для связи",
  },
]

export function QuizBlock() {
  const [step, setStep] = useState(0)
  const [radioAnswers, setRadioAnswers] = useState<Record<number, string>>({})
  const [checkboxAnswers, setCheckboxAnswers] = useState<Record<number, string[]>>({})
  const [sliderValue, setSliderValue] = useState(18)
  const [contactMethod, setContactMethod] = useState("Телефон")
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [agreed, setAgreed] = useState(true)
  const [submitted, setSubmitted] = useState(false)

  const current = QUESTIONS[step]
  const total = QUESTIONS.length
  const progress = ((step + 1) / total) * 100

  const handleNext = () => {
    if (step < total - 1) setStep(step + 1)
  }
  const handlePrev = () => {
    if (step > 0) setStep(step - 1)
  }

  const toggleCheckbox = (qId: number, option: string) => {
    setCheckboxAnswers((prev) => {
      const existing = prev[qId] || []
      if (existing.includes(option)) {
        return { ...prev, [qId]: existing.filter((o) => o !== option) }
      }
      return { ...prev, [qId]: [...existing, option] }
    })
  }

  return (
    <section className="py-16 px-4" style={{ backgroundColor: "#f5f5f7" }}>
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 leading-tight">
          Ответь на{" "}
          <span style={{ color: "#c0392b" }}>5 вопросов</span>
          {", "}чтобы мы подобрали
          <br />
          для тебя лучшие условия службы
        </h2>

        {/* Card */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm flex flex-col md:flex-row" style={{ minHeight: "clamp(400px, 70vw, 520px)" }}>
          {/* Left sidebar */}
          <div
            className="hidden md:flex flex-col justify-between p-6"
            style={{ width: 280, minWidth: 280, backgroundColor: "#f8f8f8", borderRight: "1px solid #efefef" }}
          >
            <div>
              <div className="mb-4">
                <Image
                  src="/advisor.jpg"
                  alt="Громов Сергей"
                  width={72}
                  height={72}
                  className="rounded-lg object-cover"
                  style={{ width: 72, height: 72 }}
                />
              </div>
              <div
                className="rounded-xl p-4"
                style={{ backgroundColor: "#fff", border: "1px solid #efefef" }}
              >
                <p className="font-bold text-gray-900 mb-1 text-sm">Громов Сергей</p>
                <p className="text-gray-500 text-sm leading-relaxed">{current.tip}</p>
              </div>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Если есть вопросы,{" "}
              <br />
              оставьте заявку на сайте
            </p>
          </div>

          {/* Right content */}
          <div className="flex flex-col flex-1">
            {/* Progress bar */}
            <div className="h-1.5 w-full" style={{ backgroundColor: "#f0d0cf" }}>
              <div
                className="h-full transition-all duration-300"
                style={{ width: `${progress}%`, backgroundColor: "#c0392b" }}
              />
            </div>

            <div className="flex-1 p-5 sm:p-8 flex flex-col justify-between">
              {/* Question area */}
              <div className="flex-1">
                {/* RADIO */}
                {current.type === "radio" && (
                  <>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">{current.question}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {current.options.map((option, i) => {
                        const isFullWidth =
                          current.fullWidthLast && i === current.options.length - 1 && current.options.length % 2 !== 0
                        const selected = radioAnswers[current.id] === option
                        return (
                          <button
                            key={option}
                            onClick={() => setRadioAnswers((p) => ({ ...p, [current.id]: option }))}
                            className={`flex items-center gap-3 rounded-xl px-4 py-3.5 text-left text-sm transition-all ${
                              isFullWidth ? "col-span-2" : ""
                            }`}
                            style={{
                              backgroundColor: selected ? "#fdf0ef" : "#f5f5f7",
                              border: selected ? "1.5px solid #c0392b" : "1.5px solid transparent",
                              color: "#222",
                            }}
                          >
                            {/* Radio circle */}
                            <span
                              className="flex-shrink-0 rounded-full flex items-center justify-center"
                              style={{
                                width: 20,
                                height: 20,
                                border: selected ? "2px solid #c0392b" : "2px solid #c0392b",
                                backgroundColor: "transparent",
                              }}
                            >
                              {selected && (
                                <span
                                  className="rounded-full"
                                  style={{ width: 10, height: 10, backgroundColor: "#c0392b" }}
                                />
                              )}
                            </span>
                            {option}
                          </button>
                        )
                      })}
                    </div>
                  </>
                )}

                {/* SLIDER */}
                {current.type === "slider" && (
                  <>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-8">{current.question}</h3>
                    <div className="pr-4">
                      {/* Value tooltip */}
                      <div className="mb-3 relative" style={{ height: 36 }}>
                        <div
                          className="absolute flex items-center justify-center rounded-lg text-sm font-semibold text-gray-800"
                          style={{
                            left: `calc(${((sliderValue - current.min) / (current.max - current.min)) * 100}% - 18px)`,
                            top: 0,
                            width: 36,
                            height: 36,
                            backgroundColor: "#fff",
                            border: "1.5px solid #e0e0e0",
                            transition: "left 0.05s",
                          }}
                        >
                          {sliderValue}
                        </div>
                      </div>
                      {/* Slider */}
                      <div className="relative mb-2">
                        <input
                          type="range"
                          min={current.min}
                          max={current.max}
                          value={sliderValue}
                          onChange={(e) => setSliderValue(Number(e.target.value))}
                          className="w-full appearance-none h-0.5 rounded-full outline-none cursor-pointer"
                          style={{
                            background: `linear-gradient(to right, #c0392b 0%, #c0392b ${
                              ((sliderValue - current.min) / (current.max - current.min)) * 100
                            }%, #e0e0e0 ${
                              ((sliderValue - current.min) / (current.max - current.min)) * 100
                            }%, #e0e0e0 100%)`,
                            accentColor: "#c0392b",
                          }}
                        />
                      </div>
                      <div className="flex justify-between text-sm text-gray-500">
                        <span>{current.min}</span>
                        <span>{current.max}</span>
                      </div>
                    </div>
                  </>
                )}

                {/* CHECKBOX */}
                {current.type === "checkbox" && (
                  <>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">{current.question}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {current.options.map((option) => {
                        const selected = (checkboxAnswers[current.id] || []).includes(option)
                        return (
                          <button
                            key={option}
                            onClick={() => toggleCheckbox(current.id, option)}
                            className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-left text-sm transition-all"
                            style={{
                              backgroundColor: "#f5f5f7",
                              border: selected ? "1.5px solid #c0392b" : "1.5px solid transparent",
                              color: "#222",
                            }}
                          >
                            {/* Checkbox */}
                            <span
                              className="flex-shrink-0 rounded flex items-center justify-center"
                              style={{
                                width: 18,
                                height: 18,
                                border: "2px solid #c0392b",
                                backgroundColor: selected ? "#c0392b" : "transparent",
                              }}
                            >
                              {selected && (
                                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                                  <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              )}
                            </span>
                            {option}
                          </button>
                        )
                      })}
                    </div>
                  </>
                )}

                {/* CONTACT */}
                {current.type === "contact" && (
                  <>
                    {submitted ? (
                      <div className="flex flex-col items-center justify-center h-full py-12">
                        <div className="text-4xl mb-4" style={{ color: "#c0392b" }}>✓</div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">Заявка отправлена!</h3>
                        <p className="text-gray-500">Мы свяжемся с вами в ближайшее время.</p>
                      </div>
                    ) : (
                      <>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">{current.question}</h3>
                        <p className="text-gray-500 text-sm mb-6">Укажите ваш номер телефона, чтобы мы с вами связались</p>
                        <p className="text-sm text-gray-700 mb-2">Удобный способ для связи</p>
                        {/* Contact method select */}
                        <div
                          className="flex items-center justify-between rounded-xl px-4 py-3.5 mb-4 cursor-pointer"
                          style={{ backgroundColor: "#f5f5f7", border: "1.5px solid #e0e0e0" }}
                        >
                          <span className="text-gray-800 text-sm">{contactMethod}</span>
                          <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                            <path d="M1 1L6 6L11 1" stroke="#c0392b" strokeWidth="2" strokeLinecap="round" />
                          </svg>
                        </div>
                        {/* Name */}
                        <input
                          type="text"
                          placeholder="Ваше имя"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full rounded-xl px-4 py-3.5 text-sm mb-4 outline-none"
                          style={{ backgroundColor: "#f5f5f7", border: "1.5px solid #e0e0e0", color: "#222" }}
                        />
                        {/* Phone */}
                        <div
                          className="flex items-center gap-2 rounded-xl px-4 py-3.5 mb-5"
                          style={{ backgroundColor: "#f5f5f7", border: "1.5px solid #e0e0e0" }}
                        >
                          <span className="text-base">🇷🇺</span>
                          <span className="text-gray-400 text-sm">▾</span>
                          <input
                            type="tel"
                            placeholder="+7 (000) 000-00-00"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="flex-1 outline-none text-sm bg-transparent text-gray-800"
                          />
                        </div>
                        {/* Checkbox terms */}
                        <button
                          onClick={() => setAgreed(!agreed)}
                          className="flex items-center gap-3 text-sm text-gray-700"
                        >
                          <span
                            className="flex-shrink-0 rounded flex items-center justify-center"
                            style={{
                              width: 18,
                              height: 18,
                              border: "2px solid #c0392b",
                              backgroundColor: agreed ? "#c0392b" : "transparent",
                            }}
                          >
                            {agreed && (
                              <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                                <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            )}
                          </span>
                          <span>
                            Я принимаю{" "}
                            <span className="underline cursor-pointer">условия передачи информации</span>
                          </span>
                        </button>
                      </>
                    )}
                  </>
                )}
              </div>

              {/* Bottom bar */}
              {!submitted && (
                <div className="flex items-center justify-between mt-8 pt-4" style={{ borderTop: "1px solid #f0f0f0" }}>
                  <span className="text-sm text-gray-400">Шаг:{step + 1}/{total}</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handlePrev}
                      disabled={step === 0}
                      className="flex items-center justify-center rounded-xl transition-all"
                      style={{
                        width: 44,
                        height: 44,
                        border: "1.5px solid #e0e0e0",
                        backgroundColor: step === 0 ? "#f5f5f7" : "#fff",
                        color: step === 0 ? "#bbb" : "#c0392b",
                      }}
                    >
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    <button
                      onClick={current.type === "contact" ? () => setSubmitted(true) : handleNext}
                      className="flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white transition-all"
                      style={{ backgroundColor: "#c0392b", height: 44 }}
                    >
                      {current.type === "contact" ? "Оставить заявку" : "Далее"}
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M6 3L11 8L6 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        input[type='range']::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #c0392b;
          cursor: pointer;
          box-shadow: 0 1px 4px rgba(0,0,0,0.18);
        }
        input[type='range']::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #c0392b;
          cursor: pointer;
          border: none;
        }
      `}</style>
    </section>
  )
}
