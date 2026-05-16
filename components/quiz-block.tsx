"use client"

import { useState } from "react"
import Image from "next/image"

type RadioQuestion    = { type: "radio";    id: number; question: string; tip: string; options: string[]; fullWidthLast?: boolean }
type CheckboxQuestion = { type: "checkbox"; id: number; question: string; tip: string; options: string[] }
type SliderQuestion   = { type: "slider";   id: number; question: string; tip: string; min: number; max: number }
type ContactQuestion  = { type: "contact";  id: number; question: string; tip: string }
type Question = RadioQuestion | CheckboxQuestion | SliderQuestion | ContactQuestion

const QUESTIONS: Question[] = [
  {
    type: "radio", id: 1, question: "1. Служили ли вы в армии?",
    tip: "Этот вопрос помогает нам понять ваш опыт и подготовку.",
    options: ["Срочная служба", "Не служил", "Контрактная служба (до СВО)", "Контрактная служба (был на СВО)"],
  },
  { type: "slider", id: 2, question: "Сколько вам лет?", tip: "В зависимости от возраста могут быть разные условия и требования", min: 18, max: 64 },
  {
    type: "radio", id: 3, question: "3. Есть ли проблемы со здоровьем?",
    tip: "Важно понять, сможете ли вы пройти медкомиссию — некоторые заболевания могут помешать службе.",
    options: ["Проблем со здоровьем нет", "Есть небольшие проблемы со здоровьем", "Есть проблемы со здоровьем, но хочу с ними служить", "Есть гепатит", "ВИЧ", "Затрудняюсь ответить", "Свой вариант ответа"],
    fullWidthLast: true,
  },
  {
    type: "checkbox", id: 4, question: "4. Какие предпочтения у вас к войскам?",
    tip: "Этот вопрос помогает подобрать для вас наиболее подходящую военную специальность.",
    options: ["Готов пойти в любые виды войск", "Ищу более безопасные варианты", "Хочу в ВДВ", "Хочу в РЭБ", "Хочу в артиллерию", "Хочу в морпехи (810 бригада)", "Хочу оператором БПЛА", "Хочу в Африканский корпус", "Хочу в мотострелковый полк", "Хочу водителем С, D, E"],
  },
  { type: "contact", id: 5, question: "Отлично! Остался последний шаг", tip: "Я уже готовлю решение для вас, вам остается только оставить свои контакты для связи" },
]

export function QuizBlock() {
  const [step, setStep] = useState(0)
  const [radioAnswers, setRadioAnswers] = useState<Record<number, string>>({})
  const [checkboxAnswers, setCheckboxAnswers] = useState<Record<number, string[]>>({})
  const [sliderValue, setSliderValue] = useState(18)
  const [contactMethod] = useState("Телефон")
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [agreed, setAgreed] = useState(true)
  const [submitted, setSubmitted] = useState(false)

  const current = QUESTIONS[step]
  const total = QUESTIONS.length
  const progress = ((step + 1) / total) * 100

  const handleNext = () => { if (step < total - 1) setStep(step + 1) }
  const handlePrev = () => { if (step > 0) setStep(step - 1) }
  const toggleCheckbox = (qId: number, option: string) => {
    setCheckboxAnswers((prev) => {
      const existing = prev[qId] || []
      return existing.includes(option)
        ? { ...prev, [qId]: existing.filter((o) => o !== option) }
        : { ...prev, [qId]: [...existing, option] }
    })
  }

  return (
    <section
      style={{
        backgroundColor: "#f5f5f7",
        paddingLeft: "clamp(0.75rem, 3vw, 4rem)",
        paddingRight: "clamp(0.75rem, 3vw, 4rem)",
        paddingTop: "clamp(2rem, 4vw, 4rem)",
        paddingBottom: "clamp(2rem, 4vw, 4rem)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <h2
          className="font-bold text-gray-900 text-balance"
          style={{
            fontSize: "clamp(1.3rem, 3vw, 2rem)",
            marginBottom: "clamp(1.25rem, 3vw, 2rem)",
          }}
        >
          Ответь на{" "}
          <span style={{ color: "#c0392b" }}>5 вопросов</span>
          {", "}чтобы мы подобрали для тебя лучшие условия службы
        </h2>

        {/* Card */}
        <div
          className="bg-white rounded-2xl overflow-hidden shadow-sm"
          style={{
            display: "flex",
            minHeight: "clamp(360px, 55vw, 520px)",
          }}
        >
          {/* Sidebar — hidden on narrow screens */}
          <div
            className="quiz-sidebar"
            style={{
              width: "clamp(180px, 22vw, 280px)",
              minWidth: "clamp(180px, 22vw, 280px)",
              backgroundColor: "#f8f8f8",
              borderRight: "1px solid #efefef",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "clamp(1rem, 2vw, 1.5rem)",
            }}
          >
            <div>
              <div style={{ marginBottom: "clamp(0.75rem, 1.5vw, 1rem)" }}>
                <Image
                  src="/advisor.jpg"
                  alt="Громов Сергей"
                  width={72}
                  height={72}
                  className="rounded-lg object-cover"
                  style={{ width: "clamp(48px, 7vw, 72px)", height: "clamp(48px, 7vw, 72px)" }}
                />
              </div>
              <div className="rounded-xl" style={{ backgroundColor: "#fff", border: "1px solid #efefef", padding: "clamp(0.75rem, 1.5vw, 1rem)" }}>
                <p className="font-bold text-gray-900" style={{ fontSize: "clamp(0.72rem, 1vw, 0.875rem)", marginBottom: "0.25rem" }}>Громов Сергей</p>
                <p className="text-gray-500 leading-relaxed" style={{ fontSize: "clamp(0.68rem, 1vw, 0.875rem)" }}>{current.tip}</p>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed" style={{ fontSize: "clamp(0.65rem, 0.9vw, 0.75rem)" }}>
              Если есть вопросы,<br />оставьте заявку на сайте
            </p>
          </div>

          {/* Content */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
            {/* Progress */}
            <div className="w-full" style={{ height: 6, backgroundColor: "#f0d0cf" }}>
              <div className="h-full transition-all duration-300" style={{ width: `${progress}%`, backgroundColor: "#c0392b" }} />
            </div>

            <div
              style={{
                flex: 1,
                padding: "clamp(1rem, 2.5vw, 2rem)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div style={{ flex: 1 }}>
                {/* RADIO */}
                {current.type === "radio" && (
                  <>
                    <h3 className="font-bold text-gray-900" style={{ fontSize: "clamp(1rem, 2vw, 1.5rem)", marginBottom: "clamp(1rem, 2vw, 1.5rem)" }}>{current.question}</h3>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(180px, 100%), 1fr))", gap: "0.75rem" }}>
                      {current.options.map((option, i) => {
                        const isFullWidth = current.fullWidthLast && i === current.options.length - 1 && current.options.length % 2 !== 0
                        const selected = radioAnswers[current.id] === option
                        return (
                          <button
                            key={option}
                            onClick={() => setRadioAnswers((p) => ({ ...p, [current.id]: option }))}
                            className="flex items-center gap-3 rounded-xl text-left text-sm transition-all"
                            style={{
                              padding: "clamp(0.6rem, 1.2vw, 0.875rem) clamp(0.75rem, 1.5vw, 1rem)",
                              backgroundColor: selected ? "#fdf0ef" : "#f5f5f7",
                              border: selected ? "1.5px solid #c0392b" : "1.5px solid transparent",
                              color: "#222",
                              gridColumn: isFullWidth ? "1 / -1" : undefined,
                              minHeight: 44,
                            }}
                          >
                            <span className="flex-shrink-0 rounded-full flex items-center justify-center" style={{ width: 20, height: 20, border: "2px solid #c0392b", backgroundColor: "transparent" }}>
                              {selected && <span className="rounded-full" style={{ width: 10, height: 10, backgroundColor: "#c0392b" }} />}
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
                    <h3 className="font-bold text-gray-900" style={{ fontSize: "clamp(1rem, 2vw, 1.5rem)", marginBottom: "clamp(1.25rem, 2.5vw, 2rem)" }}>{current.question}</h3>
                    <div style={{ paddingRight: "clamp(0.5rem, 1.5vw, 1rem)" }}>
                      <div className="mb-3 relative" style={{ height: 36 }}>
                        <div
                          className="absolute flex items-center justify-center rounded-lg font-semibold text-gray-800"
                          style={{
                            left: `calc(${((sliderValue - current.min) / (current.max - current.min)) * 100}% - 18px)`,
                            top: 0, width: 36, height: 36,
                            backgroundColor: "#fff", border: "1.5px solid #e0e0e0",
                            fontSize: "clamp(0.78rem, 1.1vw, 0.875rem)",
                            transition: "left 0.05s",
                          }}
                        >
                          {sliderValue}
                        </div>
                      </div>
                      <input
                        type="range" min={current.min} max={current.max} value={sliderValue}
                        onChange={(e) => setSliderValue(Number(e.target.value))}
                        className="w-full appearance-none h-0.5 rounded-full outline-none cursor-pointer"
                        style={{
                          background: `linear-gradient(to right, #c0392b 0%, #c0392b ${((sliderValue - current.min) / (current.max - current.min)) * 100}%, #e0e0e0 ${((sliderValue - current.min) / (current.max - current.min)) * 100}%, #e0e0e0 100%)`,
                          accentColor: "#c0392b",
                        }}
                      />
                      <div className="flex justify-between text-gray-500" style={{ fontSize: "clamp(0.72rem, 1vw, 0.875rem)" }}>
                        <span>{current.min}</span><span>{current.max}</span>
                      </div>
                    </div>
                  </>
                )}

                {/* CHECKBOX */}
                {current.type === "checkbox" && (
                  <>
                    <h3 className="font-bold text-gray-900" style={{ fontSize: "clamp(1rem, 2vw, 1.5rem)", marginBottom: "clamp(1rem, 2vw, 1.5rem)" }}>{current.question}</h3>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(180px, 100%), 1fr))", gap: "0.75rem" }}>
                      {current.options.map((option) => {
                        const selected = (checkboxAnswers[current.id] || []).includes(option)
                        return (
                          <button
                            key={option}
                            onClick={() => toggleCheckbox(current.id, option)}
                            className="flex items-center gap-3 rounded-xl text-left text-sm transition-all"
                            style={{
                              padding: "clamp(0.6rem, 1.2vw, 0.875rem) clamp(0.75rem, 1.5vw, 1rem)",
                              backgroundColor: "#f5f5f7",
                              border: selected ? "1.5px solid #c0392b" : "1.5px solid transparent",
                              color: "#222",
                              minHeight: 44,
                            }}
                          >
                            <span className="flex-shrink-0 rounded flex items-center justify-center" style={{ width: 18, height: 18, border: "2px solid #c0392b", backgroundColor: selected ? "#c0392b" : "transparent" }}>
                              {selected && <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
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
                  submitted ? (
                    <div className="flex flex-col items-center justify-center h-full py-12">
                      <div className="text-4xl mb-4" style={{ color: "#c0392b" }}>✓</div>
                      <h3 className="font-bold text-gray-900 mb-2" style={{ fontSize: "clamp(1.1rem, 2vw, 1.5rem)" }}>Заявка отправлена!</h3>
                      <p className="text-gray-500" style={{ fontSize: "clamp(0.78rem, 1.1vw, 0.875rem)" }}>Мы свяжемся с вами в ближайшее время.</p>
                    </div>
                  ) : (
                    <>
                      <h3 className="font-bold text-gray-900" style={{ fontSize: "clamp(1rem, 2vw, 1.5rem)", marginBottom: "0.5rem" }}>{current.question}</h3>
                      <p className="text-gray-500" style={{ fontSize: "clamp(0.72rem, 1vw, 0.875rem)", marginBottom: "clamp(0.75rem, 1.5vw, 1.5rem)" }}>Укажите ваш номер телефона, чтобы мы с вами связались</p>
                      <p className="text-gray-700" style={{ fontSize: "clamp(0.72rem, 1vw, 0.875rem)", marginBottom: "0.5rem" }}>Удобный способ для связи</p>
                      <div className="flex items-center justify-between rounded-xl cursor-pointer" style={{ backgroundColor: "#f5f5f7", border: "1.5px solid #e0e0e0", padding: "clamp(0.6rem, 1.2vw, 0.875rem) clamp(0.75rem, 1.5vw, 1rem)", marginBottom: "clamp(0.5rem, 1vw, 1rem)" }}>
                        <span className="text-gray-800" style={{ fontSize: "clamp(0.78rem, 1.1vw, 0.875rem)" }}>{contactMethod}</span>
                        <svg width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="M1 1L6 6L11 1" stroke="#c0392b" strokeWidth="2" strokeLinecap="round"/></svg>
                      </div>
                      <input
                        type="text" placeholder="Ваше имя" value={name} onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-xl outline-none"
                        style={{ backgroundColor: "#f5f5f7", border: "1.5px solid #e0e0e0", color: "#222", padding: "clamp(0.6rem, 1.2vw, 0.875rem) clamp(0.75rem, 1.5vw, 1rem)", fontSize: "clamp(0.78rem, 1.1vw, 0.875rem)", marginBottom: "clamp(0.5rem, 1vw, 1rem)" }}
                      />
                      <div className="flex items-center gap-2 rounded-xl" style={{ backgroundColor: "#f5f5f7", border: "1.5px solid #e0e0e0", padding: "clamp(0.6rem, 1.2vw, 0.875rem) clamp(0.75rem, 1.5vw, 1rem)", marginBottom: "clamp(0.75rem, 1.5vw, 1.25rem)" }}>
                        <span className="text-base">🇷🇺</span>
                        <span className="text-gray-400 text-sm">▾</span>
                        <input type="tel" placeholder="+7 (000) 000-00-00" value={phone} onChange={(e) => setPhone(e.target.value)} className="flex-1 outline-none bg-transparent text-gray-800" style={{ fontSize: "clamp(0.78rem, 1.1vw, 0.875rem)" }} />
                      </div>
                      <button onClick={() => setAgreed(!agreed)} className="flex items-center gap-3 text-gray-700" style={{ fontSize: "clamp(0.72rem, 1vw, 0.875rem)" }}>
                        <span className="flex-shrink-0 rounded flex items-center justify-center" style={{ width: 18, height: 18, border: "2px solid #c0392b", backgroundColor: agreed ? "#c0392b" : "transparent" }}>
                          {agreed && <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                        </span>
                        <span>Я принимаю <span className="underline cursor-pointer">условия передачи информации</span></span>
                      </button>
                    </>
                  )
                )}
              </div>

              {/* Bottom bar */}
              {!submitted && (
                <div className="flex items-center justify-between" style={{ marginTop: "clamp(1rem, 2vw, 2rem)", paddingTop: "1rem", borderTop: "1px solid #f0f0f0" }}>
                  <span className="text-gray-400" style={{ fontSize: "clamp(0.72rem, 1vw, 0.875rem)" }}>Шаг: {step + 1}/{total}</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handlePrev} disabled={step === 0}
                      className="flex items-center justify-center rounded-xl transition-all"
                      style={{ width: 44, height: 44, border: "1.5px solid #e0e0e0", backgroundColor: step === 0 ? "#f5f5f7" : "#fff", color: step === 0 ? "#bbb" : "#c0392b" }}
                    >
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </button>
                    <button
                      onClick={current.type === "contact" ? () => setSubmitted(true) : handleNext}
                      className="flex items-center gap-2 rounded-xl font-bold text-white transition-all"
                      style={{
                        backgroundColor: "#c0392b",
                        height: 44,
                        padding: "0 clamp(0.75rem, 2vw, 1.25rem)",
                        fontSize: "clamp(0.72rem, 1vw, 0.875rem)",
                      }}
                    >
                      {current.type === "contact" ? "Оставить заявку" : "Далее"}
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 3L11 8L6 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        input[type='range']::-webkit-slider-thumb { -webkit-appearance:none; width:20px; height:20px; border-radius:50%; background:#c0392b; cursor:pointer; box-shadow:0 1px 4px rgba(0,0,0,0.18); }
        input[type='range']::-moz-range-thumb { width:20px; height:20px; border-radius:50%; background:#c0392b; cursor:pointer; border:none; }
        /* Hide sidebar below 500px */
        @media (max-width: 500px) { .quiz-sidebar { display: none !important; } }
      `}</style>
    </section>
  )
}
