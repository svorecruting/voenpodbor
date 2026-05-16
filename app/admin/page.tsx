"use client"

/**
 * /admin — Admin page.
 *
 * - Protected by a simple password gate (sessionStorage-backed).
 * - Visually identical to the main page.
 * - Every block is wrapped with <EditableBlock> which shows a red "Edit"
 *   button on hover and opens a slide-over editor panel.
 * - All edits are persisted to localStorage and applied to the main page
 *   on its next render (via SiteContentProvider hydration).
 */

import { useState } from "react"
import { LogOut, RotateCcw, Eye } from "lucide-react"

// Auth
import { useAdminAuth } from "@/lib/use-admin-auth"
import { useSiteContent } from "@/lib/content-context"

// Editable wrapper + editor forms
import { EditableBlock } from "@/components/admin/editable-block"
import {
  HeroEditor,
  PaymentsEditor,
  BonusesEditor,
  ExtraRewardsEditor,
  ReviewsEditor,
  FaqEditor,
  AboutEditor,
  HeaderEditor,
  VacanciesEditor,
  QuizEditor,
  EquipmentEditor,
  RequirementsEditor,
  StepsEditor,
  DocumentsEditor,
  RegionsEditor,
} from "@/components/admin/block-editors"

// Content-aware block versions (read from context)
import { AdminHeroBlock } from "@/components/admin/blocks/admin-hero-block"
import { AdminPaymentsBlock } from "@/components/admin/blocks/admin-payments-block"
import { AdminBonusesBlock } from "@/components/admin/blocks/admin-bonuses-block"
import { AdminExtraRewardsBlock } from "@/components/admin/blocks/admin-extra-rewards-block"
import { AdminReviewsBlock } from "@/components/admin/blocks/admin-reviews-block"
import { AdminFaqBlock } from "@/components/admin/blocks/admin-faq-block"
import { AdminAboutBlock } from "@/components/admin/blocks/admin-about-block"

// Non-editable blocks (structural, no text content managed here)
import { SiteHeader } from "@/components/site-header"
import { BenefitsBlock } from "@/components/benefits-block"
import { VacanciesBlock } from "@/components/vacancies-block"
import { QuizBlock } from "@/components/quiz-block"
import { EquipmentBlock } from "@/components/equipment-block"
import { RequirementsBlock } from "@/components/requirements-block"
import { StepsBlock } from "@/components/steps-block"
import { DocumentsBlock } from "@/components/documents-block"
import { RegionsBlock } from "@/components/regions-block"
import { SiteFooter } from "@/components/site-footer"

// ---------------------------------------------------------------------------
// Password gate
// ---------------------------------------------------------------------------
function PasswordGate({ onLogin }: { onLogin: (pw: string) => boolean }) {
  const [pw, setPw] = useState("")
  const [error, setError] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const ok = onLogin(pw)
    if (!ok) {
      setError(true)
      setPw("")
    }
  }

  return (
    <div className="min-h-screen bg-[#f0f2f5] flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-lg p-10 w-full max-w-sm">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 bg-[#1e1e1e] rounded-md flex items-center justify-center">
            <span className="text-white font-bold text-base leading-none">Z</span>
          </div>
          <span className="font-bold text-sm uppercase tracking-wide text-[#1a1a1a]">
            КОНТРАКТ НА <span className="text-[#c0392b]">СВО</span>
          </span>
        </div>

        <h1 className="text-xl font-bold text-[#1a1a1a] mb-1">Вход в панель управления</h1>
        <p className="text-sm text-gray-400 mb-6">Введите пароль администратора</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            autoFocus
            placeholder="Пароль"
            value={pw}
            onChange={(e) => { setPw(e.target.value); setError(false) }}
            className={`w-full border rounded-lg px-4 py-2.5 text-sm outline-none transition focus:ring-2 ${
              error
                ? "border-[#c0392b] focus:ring-[#c0392b]/30"
                : "border-gray-200 focus:ring-[#c0392b]/30 focus:border-[#c0392b]"
            }`}
          />
          {error && (
            <p className="text-xs text-[#c0392b]">Неверный пароль. Попробуйте снова.</p>
          )}
          <button
            type="submit"
            className="w-full bg-[#c0392b] hover:bg-[#a93226] text-white font-semibold text-sm py-2.5 rounded-lg transition-colors"
          >
            Войти
          </button>
        </form>

        <p className="text-xs text-gray-300 mt-6 text-center">
          Демо-пароль: <span className="font-mono">admin2026</span>
        </p>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Admin toolbar (sticky top bar)
// ---------------------------------------------------------------------------
function AdminToolbar({ onLogout, onReset }: { onLogout: () => void; onReset: () => void }) {
  const [resetConfirm, setResetConfirm] = useState(false)

  function handleReset() {
    if (resetConfirm) {
      onReset()
      setResetConfirm(false)
    } else {
      setResetConfirm(true)
      setTimeout(() => setResetConfirm(false), 3000)
    }
  }

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] bg-[#1e1e1e] text-white flex items-center gap-3 px-6 py-2.5 shadow-lg">
      {/* Badge */}
      <span className="text-xs font-bold uppercase tracking-widest text-[#c0392b] shrink-0">
        ADMIN MODE
      </span>
      <span className="text-gray-600 text-xs">|</span>
      <p className="text-xs text-gray-400 flex-1">
        Наведите на блок и нажмите{" "}
        <span className="text-white font-semibold">Редактировать</span>, чтобы изменить контент
      </p>

      {/* Actions */}
      <a
        href="/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1.5 text-xs text-gray-300 hover:text-white transition-colors"
      >
        <Eye size={13} />
        Открыть сайт
      </a>

      <button
        onClick={handleReset}
        className={`flex items-center gap-1.5 text-xs transition-colors ${
          resetConfirm ? "text-[#c0392b] font-semibold" : "text-gray-300 hover:text-white"
        }`}
      >
        <RotateCcw size={13} />
        {resetConfirm ? "Нажмите ещё раз для сброса" : "Сбросить контент"}
      </button>

      <button
        onClick={onLogout}
        className="flex items-center gap-1.5 text-xs text-gray-300 hover:text-white transition-colors"
      >
        <LogOut size={13} />
        Выйти
      </button>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Main admin page
// ---------------------------------------------------------------------------
export default function AdminPage() {
  const { authed, checked, login, logout } = useAdminAuth()
  const { resetContent } = useSiteContent()

  // Prevent flash of password gate while sessionStorage is being read.
  if (!checked) return null

  if (!authed) {
    return <PasswordGate onLogin={login} />
  }

  return (
    <>
      <AdminToolbar onLogout={logout} onReset={resetContent} />

      {/* Push content down below the fixed admin toolbar */}
      <div className="pt-10">
        <EditableBlock label="Хедер" editor={<HeaderEditor />}>
          <SiteHeader />
        </EditableBlock>

        <main className="min-h-screen bg-background py-8">
          <EditableBlock label="Главный экран" editor={<HeroEditor />}>
            <AdminHeroBlock />
          </EditableBlock>

          <EditableBlock label="Денежные выплаты" editor={<PaymentsEditor />}>
            <AdminPaymentsBlock />
          </EditableBlock>

          <EditableBlock label="Премии за задачи" editor={<BonusesEditor />}>
            <AdminBonusesBlock />
          </EditableBlock>

          <EditableBlock label="Доп. вознаграждения" editor={<ExtraRewardsEditor />}>
            <AdminExtraRewardsBlock />
          </EditableBlock>

          {/* Non-editable benefits block */}
          <EditableBlock label="Льготы (редактирование недоступно)" editor={
            <p className="text-sm text-gray-400">Этот блок не имеет редактируемого контента.</p>
          }>
            <BenefitsBlock />
          </EditableBlock>

          <EditableBlock label="Гарантированное поступление в войска" editor={<VacanciesEditor />}>
            <VacanciesBlock />
          </EditableBlock>

          <EditableBlock label="Квиз" editor={<QuizEditor />}>
            <QuizBlock />
          </EditableBlock>

          <EditableBlock label="Экипировка от Правительства" editor={<EquipmentEditor />}>
            <EquipmentBlock />
          </EditableBlock>

          <EditableBlock label="Требования и условия" editor={<RequirementsEditor />}>
            <RequirementsBlock />
          </EditableBlock>

          <EditableBlock label="Этапы заключения контракта" editor={<StepsEditor />}>
            <StepsBlock />
          </EditableBlock>

          <EditableBlock label="О компании" editor={<AboutEditor />}>
            <AdminAboutBlock />
          </EditableBlock>

          <EditableBlock label="Необходимые документы" editor={<DocumentsEditor />}>
            <DocumentsBlock />
          </EditableBlock>

          <EditableBlock label="Регионы для отправки" editor={<RegionsEditor />}>
            <RegionsBlock />
          </EditableBlock>
        </main>

        <EditableBlock label="Отзывы" editor={<ReviewsEditor />}>
          <AdminReviewsBlock />
        </EditableBlock>

        <EditableBlock label="FAQ" editor={<FaqEditor />}>
          <AdminFaqBlock />
        </EditableBlock>

        <SiteFooter />
      </div>
    </>
  )
}
