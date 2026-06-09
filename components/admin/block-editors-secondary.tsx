"use client"

/**
 * Editors for secondary-page sections (vakansii, regions, usloviya,
 * viplaty, chto-delat, about, shared contract form).
 * Each editor reads from and writes to SiteContentContext, mirroring the
 * pattern used in block-editors.tsx.
 */

import { useSiteContent } from "@/lib/content-context"
import type {
  VacancyDetailItem,
  RegionLinkItem,
  ConditionCard,
  AdditionalBenefitsContent,
  HowToSignCard,
  PaymentsTableRow,
  PaymentsTabItem,
  EquipmentCategory,
  EquipmentIcon,
  MedicalExamItem,
  WhereToGoCity,
  AboutStat,
  AboutNumberedItem,
  AboutOrganizationStat,
  SiteContent,
} from "@/lib/content-types"
import { AdminImageField, AdminSection, AdminTextField } from "./admin-fields"

const addBtnCls =
  "text-xs font-medium text-[#4d675a] border border-[#4d675a] rounded-md px-3 py-1.5 hover:bg-[#4d675a]/5 transition-colors"
const removeBtnCls = "text-xs text-red-500 hover:text-red-700 transition-colors"
const rowCls = "space-y-1 border-l-2 border-gray-100 pl-3"

// ---------------------------------------------------------------------------
// Vacancies page (/vakansii)
// ---------------------------------------------------------------------------
export function VacanciesPageEditor() {
  const { content, updateSection } = useSiteContent()
  const v = content.vacanciesPage

  function set<K extends keyof typeof v>(key: K, val: (typeof v)[K]) {
    updateSection("vacanciesPage", { ...v, [key]: val })
  }

  function updateTag(idx: number, field: "label" | "id", val: string) {
    set("tags", v.tags.map((t, i) => (i === idx ? { ...t, [field]: val } : t)))
  }
  function updateDetail(idx: number, field: keyof VacancyDetailItem, val: string | string[]) {
    set("details", v.details.map((d, i) => (i === idx ? { ...d, [field]: val } : d)))
  }
  function updateRequirement(dIdx: number, rIdx: number, val: string) {
    const d = v.details[dIdx]
    updateDetail(dIdx, "requirements", d.requirements.map((r, i) => (i === rIdx ? val : r)))
  }
  function addRequirement(dIdx: number) {
    const d = v.details[dIdx]
    updateDetail(dIdx, "requirements", [...d.requirements, "Новое требование;"])
  }
  function removeRequirement(dIdx: number, rIdx: number) {
    const d = v.details[dIdx]
    updateDetail(dIdx, "requirements", d.requirements.filter((_, i) => i !== rIdx))
  }
  function addDetail() {
    const id = `vacancy-${v.details.length + 1}`
    set("details", [
      ...v.details,
      { id, title: "Новая вакансия", subtitle: "", intro: "", requirements: [], closing: "", closingBold: "" },
    ])
    set("tags", [...v.tags, { label: "Новая вакансия", id }])
  }
  function removeDetail(idx: number) {
    set("details", v.details.filter((_, i) => i !== idx))
  }

  return (
    <>
      <AdminTextField label="Заголовок страницы" value={v.heading} onChange={(val) => set("heading", val)} />

      <AdminSection title="Теги-якоря (быстрый переход)" />
      {v.tags.map((t, i) => (
        <div key={i} className={rowCls}>
          <AdminTextField label={`Тег ${i + 1} — текст`} value={t.label} onChange={(val) => updateTag(i, "label", val)} />
          <AdminTextField label="ID-якорь" value={t.id} onChange={(val) => updateTag(i, "id", val)} />
        </div>
      ))}

      <AdminSection title="Описания вакансий" />
      {v.details.map((d, i) => (
        <div key={i} className={rowCls}>
          <AdminTextField label={`Вакансия ${i + 1} — заголовок`} value={d.title} onChange={(val) => updateDetail(i, "title", val)} />
          <AdminTextField label="ID-якорь" value={d.id} onChange={(val) => updateDetail(i, "id", val)} />
          <AdminTextField label="Подзаголовок" value={d.subtitle} onChange={(val) => updateDetail(i, "subtitle", val)} />
          <AdminTextField label="Вступление" value={d.intro} onChange={(val) => updateDetail(i, "intro", val)} multiline rows={3} />
          <AdminSection title="Что требуется" />
          {d.requirements.map((r, ri) => (
            <div key={ri} className="flex gap-2 items-start">
              <div className="flex-1">
                <AdminTextField label={`Пункт ${ri + 1}`} value={r} onChange={(val) => updateRequirement(i, ri, val)} />
              </div>
              <button onClick={() => removeRequirement(i, ri)} className={`mt-5 shrink-0 ${removeBtnCls}`}>✕</button>
            </div>
          ))}
          <button onClick={() => addRequirement(i)} className={addBtnCls}>+ Добавить требование</button>
          <AdminTextField label="Заключение" value={d.closing} onChange={(val) => updateDetail(i, "closing", val)} multiline rows={2} />
          <AdminTextField label="Заключение (жирный)" value={d.closingBold} onChange={(val) => updateDetail(i, "closingBold", val)} />
          <button onClick={() => removeDetail(i)} className={removeBtnCls}>Удалить вакансию</button>
        </div>
      ))}
      <button onClick={addDetail} className={addBtnCls}>+ Добавить вакансию</button>
    </>
  )
}

// ---------------------------------------------------------------------------
// Regions page (/regions)
// ---------------------------------------------------------------------------
export function RegionsPageEditor() {
  const { content, updateSection } = useSiteContent()
  const r = content.regionsPage

  function set<K extends keyof typeof r>(key: K, val: (typeof r)[K]) {
    updateSection("regionsPage", { ...r, [key]: val })
  }
  function updateRegion(idx: number, field: keyof RegionLinkItem, val: string) {
    set("regions", r.regions.map((it, i) => (i === idx ? { ...it, [field]: val } : it)))
  }
  function addRegion() {
    set("regions", [...r.regions, { label: "Новый город", slug: "new-city" }])
  }
  function removeRegion(idx: number) {
    set("regions", r.regions.filter((_, i) => i !== idx))
  }

  return (
    <>
      <AdminTextField label="Заголовок (красный)" value={r.heading} onChange={(v) => set("heading", v)} />
      <AdminTextField label="Заголовок (тёмный)" value={r.headingAccent} onChange={(v) => set("headingAccent", v)} />
      <AdminTextField label="Подзаголовок" value={r.subtitle} onChange={(v) => set("subtitle", v)} multiline rows={2} />
      <AdminSection title="Города" />
      {r.regions.map((it, i) => (
        <div key={i} className={rowCls}>
          <AdminTextField label={`Город ${i + 1} — название`} value={it.label} onChange={(v) => updateRegion(i, "label", v)} />
          <AdminTextField label="Slug (адрес)" value={it.slug} onChange={(v) => updateRegion(i, "slug", v)} />
          <button onClick={() => removeRegion(i)} className={removeBtnCls}>Удалить</button>
        </div>
      ))}
      <button onClick={addRegion} className={addBtnCls}>+ Добавить город</button>
    </>
  )
}

// ---------------------------------------------------------------------------
// Contract conditions (/usloviya)
// ---------------------------------------------------------------------------
export function ContractConditionsEditor() {
  const { content, updateSection } = useSiteContent()
  const c = content.contractConditions

  function set<K extends keyof typeof c>(key: K, val: (typeof c)[K]) {
    updateSection("contractConditions", { ...c, [key]: val })
  }
  function updateCard(idx: number, field: keyof ConditionCard, val: string) {
    set("cards", c.cards.map((cd, i) => (i === idx ? { ...cd, [field]: val } : cd)))
  }
  function addCard() {
    set("cards", [...c.cards, { num: String(c.cards.length + 1).padStart(2, "0"), title: "Новый пункт", desc: "" }])
  }
  function removeCard(idx: number) {
    set("cards", c.cards.filter((_, i) => i !== idx))
  }

  return (
    <>
      <AdminTextField label="Заголовок (красный)" value={c.headingHighlight} onChange={(v) => set("headingHighlight", v)} />
      <AdminTextField label="Заголовок (остаток)" value={c.headingRest} onChange={(v) => set("headingRest", v)} />
      <AdminSection title="Карточки условий" />
      {c.cards.map((cd, i) => (
        <div key={i} className={rowCls}>
          <AdminTextField label={`Карточка ${i + 1} — номер`} value={cd.num} onChange={(v) => updateCard(i, "num", v)} />
          <AdminTextField label="Заголовок" value={cd.title} onChange={(v) => updateCard(i, "title", v)} />
          <AdminTextField label="Описание" value={cd.desc} onChange={(v) => updateCard(i, "desc", v)} multiline rows={2} />
          <button onClick={() => removeCard(i)} className={removeBtnCls}>Удалить</button>
        </div>
      ))}
      <button onClick={addCard} className={addBtnCls}>+ Добавить карточку</button>
    </>
  )
}

// ---------------------------------------------------------------------------
// Benefits list (federal / veteran) — shared shape
// ---------------------------------------------------------------------------
function BenefitsListEditor({ section }: { section: "federalBenefits" | "veteranBenefits" }) {
  const { content, updateSection } = useSiteContent()
  const b = content[section]

  function set<K extends keyof typeof b>(key: K, val: (typeof b)[K]) {
    updateSection(section, { ...b, [key]: val })
  }
  function updateItem(idx: number, val: string) {
    set("items", b.items.map((it, i) => (i === idx ? val : it)))
  }
  function addItem() {
    set("items", [...b.items, "Новый пункт"])
  }
  function removeItem(idx: number) {
    set("items", b.items.filter((_, i) => i !== idx))
  }

  return (
    <>
      <AdminTextField label="Заголовок (до)" value={b.headingBefore} onChange={(v) => set("headingBefore", v)} />
      <AdminTextField label="Заголовок (красный)" value={b.headingHighlight} onChange={(v) => set("headingHighlight", v)} />
      <AdminTextField label="Заголовок (после)" value={b.headingAfter} onChange={(v) => set("headingAfter", v)} />
      <AdminSection title="Пункты" />
      {b.items.map((it, i) => (
        <div key={i} className="flex gap-2 items-start">
          <div className="flex-1">
            <AdminTextField label={`Пункт ${i + 1}`} value={it} onChange={(v) => updateItem(i, v)} multiline rows={2} />
          </div>
          <button onClick={() => removeItem(i)} className={`mt-5 shrink-0 ${removeBtnCls}`}>✕</button>
        </div>
      ))}
      <button onClick={addItem} className={addBtnCls}>+ Добавить пункт</button>
    </>
  )
}

export function FederalBenefitsEditor() {
  return <BenefitsListEditor section="federalBenefits" />
}
export function VeteranBenefitsEditor() {
  return <BenefitsListEditor section="veteranBenefits" />
}

// ---------------------------------------------------------------------------
// Additional benefits (/usloviya)
// ---------------------------------------------------------------------------
export function AdditionalBenefitsEditor() {
  const { content, updateSection } = useSiteContent()
  const a = content.additionalBenefits

  function set<K extends keyof AdditionalBenefitsContent>(key: K, val: AdditionalBenefitsContent[K]) {
    updateSection("additionalBenefits", { ...a, [key]: val })
  }
  function updateItem(idx: number, val: string) {
    set("items", a.items.map((it, i) => (i === idx ? val : it)))
  }
  function addItem() {
    set("items", [...a.items, "Новый пункт"])
  }
  function removeItem(idx: number) {
    set("items", a.items.filter((_, i) => i !== idx))
  }

  return (
    <>
      <AdminTextField label="Заголовок" value={a.title} onChange={(v) => set("title", v)} />
      <AdminSection title="Пункты" />
      {a.items.map((it, i) => (
        <div key={i} className="flex gap-2 items-start">
          <div className="flex-1">
            <AdminTextField label={`Пункт ${i + 1}`} value={it} onChange={(v) => updateItem(i, v)} multiline rows={2} />
          </div>
          <button onClick={() => removeItem(i)} className={`mt-5 shrink-0 ${removeBtnCls}`}>✕</button>
        </div>
      ))}
      <button onClick={addItem} className={addBtnCls}>+ Добавить пункт</button>
    </>
  )
}

// ---------------------------------------------------------------------------
// How to sign (/usloviya, /chto-delat)
// ---------------------------------------------------------------------------
export function HowToSignEditor() {
  const { content, updateSection } = useSiteContent()
  const h = content.howToSign

  function set<K extends keyof typeof h>(key: K, val: (typeof h)[K]) {
    updateSection("howToSign", { ...h, [key]: val })
  }
  function updateCard(idx: number, field: keyof HowToSignCard, val: string | null) {
    set("cards", h.cards.map((c, i) => (i === idx ? { ...c, [field]: val } : c)))
  }
  function addCard() {
    set("cards", [...h.cards, { num: String(h.cards.length + 1).padStart(2, "0"), title: "Новый шаг", text: "", linkLabel: null, linkHref: null }])
  }
  function removeCard(idx: number) {
    set("cards", h.cards.filter((_, i) => i !== idx))
  }

  return (
    <>
      <AdminTextField label="Заголовок" value={h.title} onChange={(v) => set("title", v)} />
      <AdminTextField label="Подзаголовок" value={h.subtitle} onChange={(v) => set("subtitle", v)} multiline rows={2} />
      <AdminTextField label="Левый заголовок (красный)" value={h.leftHeadingRed} onChange={(v) => set("leftHeadingRed", v)} />
      <AdminTextField label="Левый заголовок (тёмный)" value={h.leftHeadingDark} onChange={(v) => set("leftHeadingDark", v)} />
      <AdminTextField label="Подпись советника" value={h.advisorCaption} onChange={(v) => set("advisorCaption", v)} multiline rows={2} />
      <AdminTextField label="Текст кнопки" value={h.buttonLabel} onChange={(v) => set("buttonLabel", v)} />
      <AdminSection title="Карточки шагов" />
      {h.cards.map((c, i) => (
        <div key={i} className={rowCls}>
          <AdminTextField label={`Шаг ${i + 1} — номер`} value={c.num} onChange={(v) => updateCard(i, "num", v)} />
          <AdminTextField label="Заголовок" value={c.title} onChange={(v) => updateCard(i, "title", v)} />
          <AdminTextField label="Текст" value={c.text} onChange={(v) => updateCard(i, "text", v)} multiline rows={2} />
          <AdminTextField label="Текст ссылки (или пусто)" value={c.linkLabel ?? ""} onChange={(v) => updateCard(i, "linkLabel", v || null)} />
          <AdminTextField label="Адрес ссылки (или пусто)" value={c.linkHref ?? ""} onChange={(v) => updateCard(i, "linkHref", v || null)} />
          <button onClick={() => removeCard(i)} className={removeBtnCls}>Удалить</button>
        </div>
      ))}
      <button onClick={addCard} className={addBtnCls}>+ Добавить шаг</button>
    </>
  )
}

// ---------------------------------------------------------------------------
// Payments table (/viplaty)
// ---------------------------------------------------------------------------
export function PaymentsTableEditor() {
  const { content, updateSection } = useSiteContent()
  const p = content.paymentsTable

  function setColumns(idx: number, val: string) {
    const cols = [...p.columns] as [string, string, string]
    cols[idx] = val
    updateSection("paymentsTable", { ...p, columns: cols })
  }
  function updateRow(idx: number, field: keyof PaymentsTableRow, val: string) {
    updateSection("paymentsTable", { ...p, rows: p.rows.map((r, i) => (i === idx ? { ...r, [field]: val } : r)) })
  }
  function addRow() {
    updateSection("paymentsTable", { ...p, rows: [...p.rows, { region: "Новый регион", oneTime: "", perYear: "" }] })
  }
  function removeRow(idx: number) {
    updateSection("paymentsTable", { ...p, rows: p.rows.filter((_, i) => i !== idx) })
  }

  return (
    <>
      <AdminSection title="Заголовки столбцов" />
      <AdminTextField label="Столбец 1" value={p.columns[0]} onChange={(v) => setColumns(0, v)} />
      <AdminTextField label="Столбец 2" value={p.columns[1]} onChange={(v) => setColumns(1, v)} />
      <AdminTextField label="Столбец 3" value={p.columns[2]} onChange={(v) => setColumns(2, v)} />
      <AdminSection title="Строки" />
      {p.rows.map((r, i) => (
        <div key={i} className={rowCls}>
          <AdminTextField label={`Строка ${i + 1} — регион`} value={r.region} onChange={(v) => updateRow(i, "region", v)} />
          <AdminTextField label="Единовременно" value={r.oneTime} onChange={(v) => updateRow(i, "oneTime", v)} />
          <AdminTextField label="За год" value={r.perYear} onChange={(v) => updateRow(i, "perYear", v)} />
          <button onClick={() => removeRow(i)} className={removeBtnCls}>Удалить</button>
        </div>
      ))}
      <button onClick={addRow} className={addBtnCls}>+ Добавить строку</button>
    </>
  )
}

// ---------------------------------------------------------------------------
// Payments tabs (/viplaty)
// ---------------------------------------------------------------------------
export function PaymentsTabsEditor() {
  const { content, updateSection } = useSiteContent()
  const p = content.paymentsTabs

  function updateTab(tIdx: number, field: "title", val: string) {
    updateSection("paymentsTabs", { ...p, tabs: p.tabs.map((t, i) => (i === tIdx ? { ...t, [field]: val } : t)) })
  }
  function updateTabItem(tIdx: number, iIdx: number, field: keyof PaymentsTabItem, val: string) {
    updateSection("paymentsTabs", {
      ...p,
      tabs: p.tabs.map((t, i) =>
        i === tIdx ? { ...t, items: t.items.map((it, j) => (j === iIdx ? { ...it, [field]: val } : it)) } : t,
      ),
    })
  }
  function addItem(tIdx: number) {
    updateSection("paymentsTabs", {
      ...p,
      tabs: p.tabs.map((t, i) => (i === tIdx ? { ...t, items: [...t.items, { amount: "", label: "" }] } : t)),
    })
  }
  function removeItem(tIdx: number, iIdx: number) {
    updateSection("paymentsTabs", {
      ...p,
      tabs: p.tabs.map((t, i) => (i === tIdx ? { ...t, items: t.items.filter((_, j) => j !== iIdx) } : t)),
    })
  }

  return (
    <>
      {p.tabs.map((t, tIdx) => (
        <div key={tIdx} className={rowCls}>
          <AdminTextField label={`Вкладка ${tIdx + 1} — название`} value={t.title} onChange={(v) => updateTab(tIdx, "title", v)} />
          {t.items.map((it, iIdx) => (
            <div key={iIdx} className="space-y-1 pl-2">
              <AdminTextField label={`Сумма ${iIdx + 1}`} value={it.amount} onChange={(v) => updateTabItem(tIdx, iIdx, "amount", v)} />
              <AdminTextField label="Подпись" value={it.label} onChange={(v) => updateTabItem(tIdx, iIdx, "label", v)} />
              <button onClick={() => removeItem(tIdx, iIdx)} className={removeBtnCls}>Удалить</button>
            </div>
          ))}
          <button onClick={() => addItem(tIdx)} className={addBtnCls}>+ Добавить позицию</button>
        </div>
      ))}
    </>
  )
}

// ---------------------------------------------------------------------------
// Equipment list (/viplaty)
// ---------------------------------------------------------------------------
export function EquipmentListEditor() {
  const { content, updateSection } = useSiteContent()
  const e = content.equipmentList

  function updateCategory(cIdx: number, field: "title", val: string) {
    updateSection("equipmentList", { ...e, categories: e.categories.map((c, i) => (i === cIdx ? { ...c, [field]: val } : c)) })
  }
  function updateCategoryItem(cIdx: number, iIdx: number, val: string) {
    updateSection("equipmentList", {
      ...e,
      categories: e.categories.map((c, i) => (i === cIdx ? { ...c, items: c.items.map((it, j) => (j === iIdx ? val : it)) } : c)),
    })
  }
  function addCategoryItem(cIdx: number) {
    updateSection("equipmentList", {
      ...e,
      categories: e.categories.map((c, i) => (i === cIdx ? { ...c, items: [...c.items, "Новый пункт"] } : c)),
    })
  }
  function removeCategoryItem(cIdx: number, iIdx: number) {
    updateSection("equipmentList", {
      ...e,
      categories: e.categories.map((c, i) => (i === cIdx ? { ...c, items: c.items.filter((_, j) => j !== iIdx) } : c)),
    })
  }
  function updateIcon(idx: number, field: keyof EquipmentIcon, val: string) {
    updateSection("equipmentList", { ...e, icons: e.icons.map((ic, i) => (i === idx ? { ...ic, [field]: val } : ic)) })
  }

  return (
    <>
      <AdminSection title="Категории экипировки" />
      {e.categories.map((c, cIdx) => (
        <div key={cIdx} className={rowCls}>
          <AdminTextField label={`Категория ${cIdx + 1} — название`} value={c.title} onChange={(v) => updateCategory(cIdx, "title", v)} />
          {c.items.map((it, iIdx) => (
            <div key={iIdx} className="flex gap-2 items-start pl-2">
              <div className="flex-1">
                <AdminTextField label={`Пункт ${iIdx + 1}`} value={it} onChange={(v) => updateCategoryItem(cIdx, iIdx, v)} />
              </div>
              <button onClick={() => removeCategoryItem(cIdx, iIdx)} className={`mt-5 shrink-0 ${removeBtnCls}`}>✕</button>
            </div>
          ))}
          <button onClick={() => addCategoryItem(cIdx)} className={addBtnCls}>+ Добавить пункт</button>
        </div>
      ))}
      <AdminSection title="Иконки" />
      {e.icons.map((ic, i) => (
        <div key={i} className={rowCls}>
          <AdminImageField label={`Иконка ${i + 1}`} src={ic.src} onChange={(v) => updateIcon(i, "src", v)} />
          <AdminTextField label="Альт-текст" value={ic.alt} onChange={(v) => updateIcon(i, "alt", v)} />
        </div>
      ))}
    </>
  )
}

// ---------------------------------------------------------------------------
// Medical exam (/chto-delat)
// ---------------------------------------------------------------------------
export function MedicalExamEditor() {
  const { content, updateSection } = useSiteContent()
  const m = content.medicalExam

  function set<K extends keyof typeof m>(key: K, val: (typeof m)[K]) {
    updateSection("medicalExam", { ...m, [key]: val })
  }
  function updateItem(idx: number, field: keyof MedicalExamItem, val: string) {
    set("items", m.items.map((it, i) => (i === idx ? { ...it, [field]: val } : it)))
  }
  function addItem() {
    set("items", [...m.items, { num: String(m.items.length + 1), text: "" }])
  }
  function removeItem(idx: number) {
    set("items", m.items.filter((_, i) => i !== idx))
  }

  return (
    <>
      <AdminTextField label="Заголовок (красный)" value={m.headingRed} onChange={(v) => set("headingRed", v)} />
      <AdminTextField label="Заголовок (тёмный)" value={m.headingDark} onChange={(v) => set("headingDark", v)} />
      <AdminSection title="Пункты" />
      {m.items.map((it, i) => (
        <div key={i} className={rowCls}>
          <AdminTextField label={`Пункт ${i + 1} — номер`} value={it.num} onChange={(v) => updateItem(i, "num", v)} />
          <AdminTextField label="Текст" value={it.text} onChange={(v) => updateItem(i, "text", v)} multiline rows={2} />
          <button onClick={() => removeItem(i)} className={removeBtnCls}>Удалить</button>
        </div>
      ))}
      <button onClick={addItem} className={addBtnCls}>+ Добавить пункт</button>
    </>
  )
}

// ---------------------------------------------------------------------------
// Contract signing (/chto-delat)
// ---------------------------------------------------------------------------
export function ContractSigningEditor() {
  const { content, updateSection } = useSiteContent()
  const c = content.contractSigning

  function set<K extends keyof typeof c>(key: K, val: (typeof c)[K]) {
    updateSection("contractSigning", { ...c, [key]: val })
  }

  return (
    <>
      <AdminTextField label="Заголовок (красный)" value={c.headingRed} onChange={(v) => set("headingRed", v)} />
      <AdminTextField label="Заголовок (тёмный)" value={c.headingDark} onChange={(v) => set("headingDark", v)} />
      <AdminTextField label="Текст" value={c.body} onChange={(v) => set("body", v)} multiline rows={4} />
    </>
  )
}

// ---------------------------------------------------------------------------
// Where to go (/chto-delat)
// ---------------------------------------------------------------------------
export function WhereToGoEditor() {
  const { content, updateSection } = useSiteContent()
  const w = content.whereToGo

  function set<K extends keyof typeof w>(key: K, val: (typeof w)[K]) {
    updateSection("whereToGo", { ...w, [key]: val })
  }
  function updateCity(idx: number, field: keyof WhereToGoCity, val: string) {
    set("cities", w.cities.map((c, i) => (i === idx ? { ...c, [field]: val } : c)))
  }
  function addCity() {
    set("cities", [...w.cities, { label: "Новый город", slug: "new-city" }])
  }
  function removeCity(idx: number) {
    set("cities", w.cities.filter((_, i) => i !== idx))
  }

  return (
    <>
      <AdminTextField label="Заголовок (красный)" value={w.headingRed} onChange={(v) => set("headingRed", v)} />
      <AdminTextField label="Заголовок (остаток)" value={w.headingRest} onChange={(v) => set("headingRest", v)} />
      <AdminTextField label="Подзаголовок" value={w.subtitle} onChange={(v) => set("subtitle", v)} multiline rows={2} />
      <AdminSection title="Города" />
      {w.cities.map((c, i) => (
        <div key={i} className={rowCls}>
          <AdminTextField label={`Город ${i + 1} — название`} value={c.label} onChange={(v) => updateCity(i, "label", v)} />
          <AdminTextField label="Slug (адрес)" value={c.slug} onChange={(v) => updateCity(i, "slug", v)} />
          <button onClick={() => removeCity(i)} className={removeBtnCls}>Удалить</button>
        </div>
      ))}
      <button onClick={addCity} className={addBtnCls}>+ Добавить город</button>
    </>
  )
}

// ---------------------------------------------------------------------------
// About page (/about) — hero with stats
// ---------------------------------------------------------------------------
export function AboutPageEditor() {
  const { content, updateSection } = useSiteContent()
  const a = content.aboutPage

  function set<K extends keyof typeof a>(key: K, val: (typeof a)[K]) {
    updateSection("aboutPage", { ...a, [key]: val })
  }
  function updateStat(idx: number, field: keyof AboutStat, val: string) {
    set("stats", a.stats.map((s, i) => (i === idx ? { ...s, [field]: val } : s)))
  }

  return (
    <>
      <AdminTextField label="Заголовок" value={a.heading} onChange={(v) => set("heading", v)} />
      <AdminTextField label="Описание" value={a.description} onChange={(v) => set("description", v)} multiline rows={4} />
      <AdminSection title="Показатели" />
      {a.stats.map((s, i) => (
        <div key={i} className={rowCls}>
          <AdminTextField label={`Показатель ${i + 1} — значение`} value={s.value} onChange={(v) => updateStat(i, "value", v)} />
          <AdminTextField label="Подпись" value={s.label} onChange={(v) => updateStat(i, "label", v)} />
        </div>
      ))}
    </>
  )
}

// ---------------------------------------------------------------------------
// About services (/about)
// ---------------------------------------------------------------------------
export function AboutServicesEditor() {
  const { content, updateSection } = useSiteContent()
  const a = content.aboutServices

  function updateItem(idx: number, field: keyof AboutNumberedItem, val: string) {
    updateSection("aboutServices", { ...a, items: a.items.map((it, i) => (i === idx ? { ...it, [field]: val } : it)) })
  }
  function addItem() {
    updateSection("aboutServices", { ...a, items: [...a.items, { title: "Новый пункт", description: "" }] })
  }
  function removeItem(idx: number) {
    updateSection("aboutServices", { ...a, items: a.items.filter((_, i) => i !== idx) })
  }

  return (
    <>
      <AdminSection title="Услуги" />
      {a.items.map((it, i) => (
        <div key={i} className={rowCls}>
          <AdminTextField label={`Пункт ${i + 1} — заголовок`} value={it.title} onChange={(v) => updateItem(i, "title", v)} />
          <AdminTextField label="Описание" value={it.description} onChange={(v) => updateItem(i, "description", v)} multiline rows={2} />
          <button onClick={() => removeItem(i)} className={removeBtnCls}>Удалить</button>
        </div>
      ))}
      <button onClick={addItem} className={addBtnCls}>+ Добавить пункт</button>
    </>
  )
}

// ---------------------------------------------------------------------------
// About offer (/about)
// ---------------------------------------------------------------------------
export function AboutOfferEditor() {
  const { content, updateSection } = useSiteContent()
  const a = content.aboutOffer

  function set<K extends keyof typeof a>(key: K, val: (typeof a)[K]) {
    updateSection("aboutOffer", { ...a, [key]: val })
  }
  function updateItem(idx: number, field: keyof AboutNumberedItem, val: string) {
    set("items", a.items.map((it, i) => (i === idx ? { ...it, [field]: val } : it)))
  }
  function addItem() {
    set("items", [...a.items, { title: "Новый пункт", description: "" }])
  }
  function removeItem(idx: number) {
    set("items", a.items.filter((_, i) => i !== idx))
  }

  return (
    <>
      <AdminTextField label="Заголовок" value={a.heading} onChange={(v) => set("heading", v)} />
      <AdminSection title="Пункты предложения" />
      {a.items.map((it, i) => (
        <div key={i} className={rowCls}>
          <AdminTextField label={`Пункт ${i + 1} — заголовок`} value={it.title} onChange={(v) => updateItem(i, "title", v)} />
          <AdminTextField label="Описание" value={it.description} onChange={(v) => updateItem(i, "description", v)} multiline rows={2} />
          <button onClick={() => removeItem(i)} className={removeBtnCls}>Удалить</button>
        </div>
      ))}
      <button onClick={addItem} className={addBtnCls}>+ Добавить пункт</button>
    </>
  )
}

// ---------------------------------------------------------------------------
// About organization (/about) — stats banner
// ---------------------------------------------------------------------------
export function AboutOrganizationEditor() {
  const { content, updateSection } = useSiteContent()
  const a = content.aboutOrganization

  function set<K extends keyof typeof a>(key: K, val: (typeof a)[K]) {
    updateSection("aboutOrganization", { ...a, [key]: val })
  }
  function updateStat(idx: number, field: keyof AboutOrganizationStat, val: string) {
    set("stats", a.stats.map((s, i) => (i === idx ? { ...s, [field]: val } : s)))
  }

  return (
    <>
      <AdminTextField label="Заголовок (до)" value={a.headingBefore} onChange={(v) => set("headingBefore", v)} />
      <AdminTextField label="Заголовок (красный)" value={a.headingHighlight} onChange={(v) => set("headingHighlight", v)} />
      <AdminSection title="Показатели" />
      {a.stats.map((s, i) => (
        <div key={i} className={rowCls}>
          <AdminTextField label={`Показатель ${i + 1} — значение`} value={s.value} onChange={(v) => updateStat(i, "value", v)} />
          <AdminTextField label="Подпись" value={s.label} onChange={(v) => updateStat(i, "label", v)} />
        </div>
      ))}
    </>
  )
}

// ---------------------------------------------------------------------------
// Contract form (shared CTA)
// ---------------------------------------------------------------------------
export function ContractFormEditor() {
  const { content, updateSection } = useSiteContent()
  const f = content.contractForm

  function set<K extends keyof typeof f>(key: K, val: (typeof f)[K]) {
    updateSection("contractForm", { ...f, [key]: val })
  }
  function updateQuestion(idx: number, val: string) {
    set("questions", f.questions.map((q, i) => (i === idx ? val : q)))
  }
  function addQuestion() {
    set("questions", [...f.questions, "Новый вопрос?"])
  }
  function removeQuestion(idx: number) {
    set("questions", f.questions.filter((_, i) => i !== idx))
  }

  return (
    <>
      <AdminTextField label="Заголовок" value={f.heading} onChange={(v) => set("heading", v)} multiline rows={2} />
      <AdminTextField label="Подзаголовок" value={f.subtitle} onChange={(v) => set("subtitle", v)} multiline rows={2} />
      <AdminSection title="Вопросы консультации" />
      {f.questions.map((q, i) => (
        <div key={i} className="flex gap-2 items-start">
          <div className="flex-1">
            <AdminTextField label={`Вопрос ${i + 1}`} value={q} onChange={(v) => updateQuestion(i, v)} />
          </div>
          <button onClick={() => removeQuestion(i)} className={`mt-5 shrink-0 ${removeBtnCls}`}>✕</button>
        </div>
      ))}
      <button onClick={addQuestion} className={addBtnCls}>+ Добавить вопрос</button>
      <AdminSection title="Кнопка и согласие" />
      <AdminTextField label="Текст кнопки" value={f.submitLabel} onChange={(v) => set("submitLabel", v)} />
      <AdminTextField label="Текст согласия (ссылка)" value={f.consentText} onChange={(v) => set("consentText", v)} />
      <AdminSection title="Экран успеха" />
      <AdminTextField label="Заголовок успеха" value={f.successHeading} onChange={(v) => set("successHeading", v)} />
      <AdminTextField label="Текст успеха" value={f.successBody} onChange={(v) => set("successBody", v)} multiline rows={2} />
    </>
  )
}

// Re-export type for convenience (keeps imports satisfied if needed elsewhere)
export type { SiteContent }
