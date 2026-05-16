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
  ReviewItem,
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
