"use client"

/**
 * Per-block editor forms rendered inside <EditableBlock editor={...}>.
 * Each editor reads from and writes to SiteContentContext.
 */

import { useSiteContent } from "@/lib/content-context"
import type {
  BonusItem,
  ExtraRewardItem,
  FaqItem,
  PaymentItem,
  RequirementCard,
  ReviewItem,
  StepItem,
  VacancyItem,
  DocumentItem,
  RegionItem,
} from "@/lib/content-types"
import { AdminImageField, AdminSection, AdminTextField } from "./admin-fields"

// ---------------------------------------------------------------------------
// Hero editor
// ---------------------------------------------------------------------------
export function HeroEditor() {
  const { content, updateSection } = useSiteContent()
  const hero = content.hero

  function set<K extends keyof typeof hero>(key: K, val: typeof hero[K]) {
    updateSection("hero", { ...hero, [key]: val })
  }

  return (
    <>
      <AdminTextField label="Заголовок" value={hero.heading} onChange={(v) => set("heading", v)} />
      <AdminTextField label="Подзаголовок" value={hero.subheading} onChange={(v) => set("subheading", v)} />
      <AdminTextField label="Описание" value={hero.bodyText} onChange={(v) => set("bodyText", v)} multiline rows={3} />
      <AdminTextField label="Текст кнопки" value={hero.ctaLabel} onChange={(v) => set("ctaLabel", v)} />
      <AdminImageField label="Фото (герой)" src={hero.heroImage} onChange={(v) => set("heroImage", v)} />
    </>
  )
}

// ---------------------------------------------------------------------------
// Payments editor
// ---------------------------------------------------------------------------
export function PaymentsEditor() {
  const { content, updateSection } = useSiteContent()
  const payments = content.payments

  function updateItem(index: number, field: keyof PaymentItem, val: string) {
    const next = payments.map((p, i) => (i === index ? { ...p, [field]: val } : p))
    updateSection("payments", next)
  }

  return (
    <>
      {payments.map((p, i) => (
        <div key={i} className="space-y-2">
          <AdminSection title={`Строка ${p.num}`} />
          <AdminTextField label="Название" value={p.label} onChange={(v) => updateItem(i, "label", v)} multiline rows={2} />
          <AdminTextField label="Сумма" value={p.amount} onChange={(v) => updateItem(i, "amount", v)} />
        </div>
      ))}
    </>
  )
}

// ---------------------------------------------------------------------------
// Bonuses editor
// ---------------------------------------------------------------------------
export function BonusesEditor() {
  const { content, updateSection } = useSiteContent()
  const bonuses = content.bonuses

  function updateItem(index: number, field: keyof BonusItem, val: string) {
    const next = bonuses.map((b, i) => (i === index ? { ...b, [field]: val } : b))
    updateSection("bonuses", next)
  }

  return (
    <>
      {bonuses.map((b, i) => (
        <div key={i} className="space-y-2">
          <AdminSection title={`Позиция ${i + 1}`} />
          <AdminTextField label="Сумма" value={b.amount} onChange={(v) => updateItem(i, "amount", v)} />
          <AdminTextField label="Описание" value={b.description} onChange={(v) => updateItem(i, "description", v)} multiline rows={2} />
          <AdminImageField label="Иконка" src={b.iconSrc} onChange={(v) => updateItem(i, "iconSrc", v)} />
        </div>
      ))}
    </>
  )
}

// ---------------------------------------------------------------------------
// Extra rewards editor
// ---------------------------------------------------------------------------
export function ExtraRewardsEditor() {
  const { content, updateSection } = useSiteContent()
  const items = content.extraRewards

  function updateItem(index: number, field: keyof ExtraRewardItem, val: string) {
    const next = items.map((it, i) => (i === index ? { ...it, [field]: val } : it))
    updateSection("extraRewards", next)
  }

  return (
    <>
      {items.map((it, i) => (
        <div key={i} className="space-y-2">
          <AdminSection title={`Пункт ${i + 1}`} />
          <AdminTextField label="Сумма" value={it.amount} onChange={(v) => updateItem(i, "amount", v)} />
          <AdminTextField label="Описание" value={it.description} onChange={(v) => updateItem(i, "description", v)} multiline rows={2} />
          <AdminImageField label="Иконка" src={it.iconSrc} onChange={(v) => updateItem(i, "iconSrc", v)} />
        </div>
      ))}
    </>
  )
}

// ---------------------------------------------------------------------------
// Reviews editor
// ---------------------------------------------------------------------------
export function ReviewsEditor() {
  const { content, updateSection } = useSiteContent()
  const reviews = content.reviews

  function updateItem(index: number, field: keyof ReviewItem, val: string | number) {
    const next = reviews.map((r, i) => (i === index ? { ...r, [field]: val } : r))
    updateSection("reviews", next)
  }

  return (
    <>
      {reviews.map((r, i) => (
        <div key={i} className="space-y-2">
          <AdminSection title={`Отзыв ${i + 1}`} />
          <AdminTextField label="Имя" value={r.name} onChange={(v) => updateItem(i, "name", v)} />
          <AdminTextField label="Текст" value={r.text} onChange={(v) => updateItem(i, "text", v)} multiline rows={3} />
        </div>
      ))}
    </>
  )
}

// ---------------------------------------------------------------------------
// FAQ editor
// ---------------------------------------------------------------------------
export function FaqEditor() {
  const { content, updateSection } = useSiteContent()
  const faqs = content.faqs

  function updateItem(index: number, field: keyof FaqItem, val: string) {
    const next = faqs.map((f, i) => (i === index ? { ...f, [field]: val } : f))
    updateSection("faqs", next)
  }

  return (
    <>
      {faqs.map((f, i) => (
        <div key={i} className="space-y-2">
          <AdminSection title={`Вопрос ${i + 1}`} />
          <AdminTextField label="Вопрос" value={f.question} onChange={(v) => updateItem(i, "question", v)} />
          <AdminTextField label="Ответ" value={f.answer} onChange={(v) => updateItem(i, "answer", v)} multiline rows={3} />
        </div>
      ))}
    </>
  )
}

// ---------------------------------------------------------------------------
// About editor
// ---------------------------------------------------------------------------
export function AboutEditor() {
  const { content, updateSection } = useSiteContent()
  const about = content.about

  function set<K extends keyof typeof about>(key: K, val: typeof about[K]) {
    updateSection("about", { ...about, [key]: val })
  }

  return (
    <>
      <AdminTextField label="Заголовок" value={about.heading} onChange={(v) => set("heading", v)} />
      <AdminTextField label="Первый абзац" value={about.body1} onChange={(v) => set("body1", v)} multiline rows={3} />
      <AdminTextField label="Пункт 1" value={about.bullet1} onChange={(v) => set("bullet1", v)} multiline rows={2} />
      <AdminTextField label="Пункт 2" value={about.bullet2} onChange={(v) => set("bullet2", v)} multiline rows={2} />
      <AdminTextField label="Пункт 3" value={about.bullet3} onChange={(v) => set("bullet3", v)} multiline rows={2} />
      <AdminTextField label="Заключительный абзац" value={about.body2} onChange={(v) => set("body2", v)} multiline rows={2} />
      <AdminImageField label="Фото" src={about.photoSrc} onChange={(v) => set("photoSrc", v)} />
    </>
  )
}

// ---------------------------------------------------------------------------
// Header editor
// ---------------------------------------------------------------------------
export function HeaderEditor() {
  const { content, updateSection } = useSiteContent()
  const hdr = content.header

  function set<K extends keyof typeof hdr>(key: K, val: typeof hdr[K]) {
    updateSection("header", { ...hdr, [key]: val })
  }

  function updateNavItem(idx: number, field: "label" | "hasDropdown", val: string | boolean) {
    const next = hdr.navItems.map((item, i) => i === idx ? { ...item, [field]: val } : item)
    set("navItems", next)
  }

  return (
    <>
      <AdminSection title="Верхняя строка" />
      <AdminTextField label="Текст (верхняя строка)" value={hdr.topBarText} onChange={(v) => set("topBarText", v)} />
      <AdminTextField label="Телефон (отображение)" value={hdr.phone} onChange={(v) => set("phone", v)} />
      <AdminTextField label="Телефон (ссылка href)" value={hdr.phoneHref} onChange={(v) => set("phoneHref", v)} />
      <AdminSection title="Ссылки мессенджеров" />
      <AdminTextField label="Telegram ссылка" value={hdr.telegramHref} onChange={(v) => set("telegramHref", v)} />
      <AdminTextField label="MAX ссылка" value={hdr.maxHref} onChange={(v) => set("maxHref", v)} />
      <AdminSection title="Логотип" />
      <AdminTextField label="Подпись логотипа" value={hdr.logoSubtitle} onChange={(v) => set("logoSubtitle", v)} />
      <AdminSection title="Навигация" />
      {hdr.navItems.map((item, idx) => (
        <div key={idx} className="space-y-1">
          <AdminTextField
            label={`Пункт ${idx + 1}`}
            value={item.label}
            onChange={(v) => updateNavItem(idx, "label", v)}
          />
        </div>
      ))}
    </>
  )
}

// ---------------------------------------------------------------------------
// Vacancies editor
// ---------------------------------------------------------------------------
export function VacanciesEditor() {
  const { content, updateSection } = useSiteContent()
  const v = content.vacancies

  function set<K extends keyof typeof v>(key: K, val: typeof v[K]) {
    updateSection("vacancies", { ...v, [key]: val })
  }

  function updateVacancy(idx: number, field: keyof VacancyItem, val: string | null) {
    const next = v.vacancies.map((item, i) => i === idx ? { ...item, [field]: val } : item)
    set("vacancies", next)
  }

  function addVacancy() {
    set("vacancies", [...v.vacancies, { name: "Новая вакансия", label: null }])
  }

  function removeVacancy(idx: number) {
    set("vacancies", v.vacancies.filter((_, i) => i !== idx))
  }

  function updateBullet(idx: number, val: string) {
    const next = v.cardBullets.map((b, i) => i === idx ? val : b)
    set("cardBullets", next)
  }

  return (
    <>
      <AdminTextField label="Заголовок раздела" value={v.heading} onChange={(val) => set("heading", val)} />
      <AdminSection title="Карточка (левая часть)" />
      <AdminTextField label="Заголовок карточки" value={v.cardHeading} onChange={(val) => set("cardHeading", val)} />
      <AdminTextField label="Текст карточки" value={v.cardBody} onChange={(val) => set("cardBody", val)} multiline rows={3} />
      {v.cardBullets.map((b, i) => (
        <AdminTextField key={i} label={`Пункт ${i + 1}`} value={b} onChange={(val) => updateBullet(i, val)} />
      ))}
      <AdminSection title="Список вакансий" />
      <AdminTextField label="Заголовок списка" value={v.listHeading} onChange={(val) => set("listHeading", val)} />
      <AdminTextField label="Текст кнопки" value={v.buttonLabel} onChange={(val) => set("buttonLabel", val)} />
      {v.vacancies.map((item, idx) => (
        <div key={idx} className="space-y-1 border-l-2 border-gray-100 pl-3">
          <AdminTextField
            label={`Вакансия ${idx + 1} — название`}
            value={item.name}
            onChange={(val) => updateVacancy(idx, "name", val)}
          />
          <AdminTextField
            label="Метка (или пусто)"
            value={item.label ?? ""}
            onChange={(val) => updateVacancy(idx, "label", val || null)}
          />
          <button
            onClick={() => removeVacancy(idx)}
            className="text-xs text-red-500 hover:text-red-700 transition-colors"
          >
            Удалить
          </button>
        </div>
      ))}
      <button
        onClick={addVacancy}
        className="text-xs font-medium text-[#4d675a] border border-[#4d675a] rounded-md px-3 py-1.5 hover:bg-[#4d675a]/5 transition-colors"
      >
        + Добавить вакансию
      </button>
    </>
  )
}

// ---------------------------------------------------------------------------
// Quiz editor
// ---------------------------------------------------------------------------
export function QuizEditor() {
  const { content, updateSection } = useSiteContent()
  const quiz = content.quiz

  function set<K extends keyof typeof quiz>(key: K, val: typeof quiz[K]) {
    updateSection("quiz", { ...quiz, [key]: val })
  }

  function updateQuestionField(qIdx: number, field: string, val: string | number | boolean | string[]) {
    const next = quiz.questions.map((q, i) =>
      i === qIdx ? { ...q, [field]: val } : q
    )
    set("questions", next)
  }

  function updateOption(qIdx: number, oIdx: number, val: string) {
    const q = quiz.questions[qIdx]
    if (!q.options) return
    const opts = q.options.map((o, i) => i === oIdx ? val : o)
    updateQuestionField(qIdx, "options", opts)
  }

  return (
    <>
      <AdminTextField label="Заголовок квиза" value={quiz.heading} onChange={(v) => set("heading", v)} />
      <AdminSection title="Советник" />
      <AdminTextField label="Имя советника" value={quiz.advisorName} onChange={(v) => set("advisorName", v)} />
      <AdminTextField label="Сноска советника" value={quiz.advisorFootnote} onChange={(v) => set("advisorFootnote", v)} />
      <AdminSection title="Контактный шаг" />
      <AdminTextField label="Подзаголовок контакта" value={quiz.contactSubtitle} onChange={(v) => set("contactSubtitle", v)} />
      <AdminTextField label="Кнопка отправки" value={quiz.submitLabel} onChange={(v) => set("submitLabel", v)} />
      <AdminTextField label="Заголовок успеха" value={quiz.successHeading} onChange={(v) => set("successHeading", v)} />
      <AdminTextField label="Текст успеха" value={quiz.successBody} onChange={(v) => set("successBody", v)} />
      <AdminSection title="Вопросы" />
      {quiz.questions.map((q, qIdx) => (
        <div key={qIdx} className="space-y-2 border-l-2 border-gray-100 pl-3">
          <AdminTextField
            label={`Вопрос ${qIdx + 1} — текст`}
            value={q.question}
            onChange={(v) => updateQuestionField(qIdx, "question", v)}
          />
          <AdminTextField
            label="Подсказка советника"
            value={q.tip}
            onChange={(v) => updateQuestionField(qIdx, "tip", v)}
            multiline
            rows={2}
          />
          {q.options && q.options.map((opt, oIdx) => (
            <AdminTextField
              key={oIdx}
              label={`Вариант ${oIdx + 1}`}
              value={opt}
              onChange={(v) => updateOption(qIdx, oIdx, v)}
            />
          ))}
        </div>
      ))}
    </>
  )
}

// ---------------------------------------------------------------------------
// Equipment editor
// ---------------------------------------------------------------------------
export function EquipmentEditor() {
  const { content, updateSection } = useSiteContent()
  const eq = content.equipment

  function set<K extends keyof typeof eq>(key: K, val: typeof eq[K]) {
    updateSection("equipment", { ...eq, [key]: val })
  }

  function updateItem(idx: number, val: string) {
    const next = eq.items.map((it, i) => i === idx ? val : it)
    set("items", next)
  }

  function addItem() {
    set("items", [...eq.items, `${eq.items.length + 1}. Новый пункт`])
  }

  function removeItem(idx: number) {
    set("items", eq.items.filter((_, i) => i !== idx))
  }

  return (
    <>
      <AdminTextField label="Заголовок" value={eq.heading} onChange={(v) => set("heading", v)} />
      <AdminSection title="Список экипировки" />
      {eq.items.map((item, idx) => (
        <div key={idx} className="flex gap-2 items-start">
          <div className="flex-1">
            <AdminTextField
              label={`Позиция ${idx + 1}`}
              value={item}
              onChange={(v) => updateItem(idx, v)}
            />
          </div>
          <button
            onClick={() => removeItem(idx)}
            className="mt-5 text-xs text-red-500 hover:text-red-700 transition-colors shrink-0"
          >
            ✕
          </button>
        </div>
      ))}
      <button
        onClick={addItem}
        className="text-xs font-medium text-[#4d675a] border border-[#4d675a] rounded-md px-3 py-1.5 hover:bg-[#4d675a]/5 transition-colors"
      >
        + Добавить позицию
      </button>
    </>
  )
}

// ---------------------------------------------------------------------------
// Requirements editor
// ---------------------------------------------------------------------------
export function RequirementsEditor() {
  const { content, updateSection } = useSiteContent()
  const req = content.requirements

  function set<K extends keyof typeof req>(key: K, val: typeof req[K]) {
    updateSection("requirements", { ...req, [key]: val })
  }

  function updateCard(idx: number, field: keyof RequirementCard, val: string | null) {
    const next = req.cards.map((c, i) => i === idx ? { ...c, [field]: val } : c)
    set("cards", next)
  }

  function addCard() {
    set("cards", [...req.cards, { num: `0${req.cards.length + 1}`, title: "Новое требование:", desc: "", link: null }])
  }

  function removeCard(idx: number) {
    set("cards", req.cards.filter((_, i) => i !== idx))
  }

  return (
    <>
      <AdminTextField label="Заголовок раздела" value={req.heading} onChange={(v) => set("heading", v)} />
      <AdminTextField label="Подпись советника" value={req.advisorCaption} onChange={(v) => set("advisorCaption", v)} multiline rows={2} />
      <AdminTextField label="Текст кнопки" value={req.buttonLabel} onChange={(v) => set("buttonLabel", v)} />
      <AdminSection title="Карточки требований" />
      {req.cards.map((card, idx) => (
        <div key={idx} className="space-y-1 border-l-2 border-gray-100 pl-3">
          <AdminTextField label={`Карточка ${idx + 1} — номер`} value={card.num} onChange={(v) => updateCard(idx, "num", v)} />
          <AdminTextField label="Заголовок" value={card.title} onChange={(v) => updateCard(idx, "title", v)} />
          <AdminTextField label="Описание" value={card.desc} onChange={(v) => updateCard(idx, "desc", v)} multiline rows={2} />
          <AdminTextField label="Ссылка (или пусто)" value={card.link ?? ""} onChange={(v) => updateCard(idx, "link", v || null)} />
          <button onClick={() => removeCard(idx)} className="text-xs text-red-500 hover:text-red-700 transition-colors">Удалить</button>
        </div>
      ))}
      <button
        onClick={addCard}
        className="text-xs font-medium text-[#4d675a] border border-[#4d675a] rounded-md px-3 py-1.5 hover:bg-[#4d675a]/5 transition-colors"
      >
        + Добавить карточку
      </button>
    </>
  )
}

// ---------------------------------------------------------------------------
// Steps editor
// ---------------------------------------------------------------------------
export function StepsEditor() {
  const { content, updateSection } = useSiteContent()
  const st = content.steps

  function set<K extends keyof typeof st>(key: K, val: typeof st[K]) {
    updateSection("steps", { ...st, [key]: val })
  }

  function updateStep(idx: number, field: keyof StepItem, val: string) {
    const next = st.steps.map((s, i) => i === idx ? { ...s, [field]: val } : s)
    set("steps", next)
  }

  function updateDarkStep(field: keyof StepItem, val: string) {
    set("darkStep", { ...st.darkStep, [field]: val })
  }

  return (
    <>
      <AdminTextField label="Заголовок раздела" value={st.heading} onChange={(v) => set("heading", v)} />
      <AdminTextField label="Подзаголовок" value={st.subtitle} onChange={(v) => set("subtitle", v)} multiline rows={2} />
      <AdminSection title="Этапы" />
      {st.steps.map((step, idx) => (
        <div key={idx} className="space-y-1 border-l-2 border-gray-100 pl-3">
          <AdminTextField label={`Этап ${idx + 1} — номер`} value={step.num} onChange={(v) => updateStep(idx, "num", v)} />
          <AdminTextField label="Заголовок" value={step.title} onChange={(v) => updateStep(idx, "title", v)} />
          <AdminTextField label="Описание" value={step.desc} onChange={(v) => updateStep(idx, "desc", v)} multiline rows={2} />
        </div>
      ))}
      <AdminSection title="Тёмная карточка (Начало службы)" />
      <AdminTextField label="Номер" value={st.darkStep.num} onChange={(v) => updateDarkStep("num", v)} />
      <AdminTextField label="Заголовок" value={st.darkStep.title} onChange={(v) => updateDarkStep("title", v)} />
      <AdminTextField label="Описание" value={st.darkStep.desc} onChange={(v) => updateDarkStep("desc", v)} multiline rows={3} />
    </>
  )
}

// ---------------------------------------------------------------------------
// Documents editor
// ---------------------------------------------------------------------------
export function DocumentsEditor() {
  const { content, updateSection } = useSiteContent()
  const docs = content.documents

  function set<K extends keyof typeof docs>(key: K, val: typeof docs[K]) {
    updateSection("documents", { ...docs, [key]: val })
  }

  function updateDoc(idx: number, field: keyof DocumentItem, val: string) {
    const next = docs.docs.map((d, i) => i === idx ? { ...d, [field]: val } : d)
    set("docs", next)
  }

  function addDoc() {
    const num = String(docs.docs.length + 1).padStart(2, "0")
    set("docs", [...docs.docs, { num, name: "Новый документ", type: "Копия" }])
  }

  function removeDoc(idx: number) {
    set("docs", docs.docs.filter((_, i) => i !== idx))
  }

  return (
    <>
      <AdminTextField label="Заголовок раздела" value={docs.heading} onChange={(v) => set("heading", v)} />
      <AdminTextField label="Подзаголовок" value={docs.subtitle} onChange={(v) => set("subtitle", v)} multiline rows={3} />
      <AdminSection title="Документы" />
      {docs.docs.map((doc, idx) => (
        <div key={idx} className="space-y-1 border-l-2 border-gray-100 pl-3">
          <AdminTextField label={`Документ ${idx + 1} — номер`} value={doc.num} onChange={(v) => updateDoc(idx, "num", v)} />
          <AdminTextField label="Название" value={doc.name} onChange={(v) => updateDoc(idx, "name", v)} />
          <AdminTextField label="Тип (Оригинал/Копия)" value={doc.type} onChange={(v) => updateDoc(idx, "type", v)} />
          <button onClick={() => removeDoc(idx)} className="text-xs text-red-500 hover:text-red-700 transition-colors">Удалить</button>
        </div>
      ))}
      <button
        onClick={addDoc}
        className="text-xs font-medium text-[#4d675a] border border-[#4d675a] rounded-md px-3 py-1.5 hover:bg-[#4d675a]/5 transition-colors"
      >
        + Добавить документ
      </button>
    </>
  )
}

// ---------------------------------------------------------------------------
// Regions editor
// ---------------------------------------------------------------------------
export function RegionsEditor() {
  const { content, updateSection } = useSiteContent()
  const reg = content.regions

  function set<K extends keyof typeof reg>(key: K, val: typeof reg[K]) {
    updateSection("regions", { ...reg, [key]: val })
  }

  function updateRegion(idx: number, field: keyof RegionItem, val: string) {
    const next = reg.regions.map((r, i) => i === idx ? { ...r, [field]: val } : r)
    set("regions", next)
  }

  function addRegion() {
    set("regions", [...reg.regions, { name: "Новый регион", image: "/cities/spb.jpg" }])
  }

  function removeRegion(idx: number) {
    set("regions", reg.regions.filter((_, i) => i !== idx))
  }

  return (
    <>
      <AdminTextField label="Заголовок раздела" value={reg.heading} onChange={(v) => set("heading", v)} />
      <AdminTextField label="Текст кнопки" value={reg.buttonLabel} onChange={(v) => set("buttonLabel", v)} />
      <AdminSection title="Регионы" />
      {reg.regions.map((region, idx) => (
        <div key={idx} className="space-y-1 border-l-2 border-gray-100 pl-3">
          <AdminTextField
            label={`Регион ${idx + 1} — название`}
            value={region.name}
            onChange={(v) => updateRegion(idx, "name", v)}
          />
          <AdminTextField
            label="Путь к изображению"
            value={region.image}
            onChange={(v) => updateRegion(idx, "image", v)}
          />
          <button onClick={() => removeRegion(idx)} className="text-xs text-red-500 hover:text-red-700 transition-colors">Удалить</button>
        </div>
      ))}
      <button
        onClick={addRegion}
        className="text-xs font-medium text-[#4d675a] border border-[#4d675a] rounded-md px-3 py-1.5 hover:bg-[#4d675a]/5 transition-colors"
      >
        + Добавить регион
      </button>
    </>
  )
}
