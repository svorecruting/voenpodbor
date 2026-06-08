"use client"

/**
 * /admin — Main page editor.
 *
 * - Protected by a simple password gate (handled by AdminPageShell).
 * - Visually identical to the main page.
 * - Every block is wrapped with <EditableBlock> which shows a red "Edit"
 *   button on hover and opens a slide-over editor panel.
 * - All edits are persisted to localStorage and applied to the public pages
 *   on their next render (via SiteContentProvider hydration).
 */

import { AdminPageShell } from "@/components/admin/admin-page-shell"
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

export default function AdminPage() {
  return (
    <AdminPageShell>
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
    </AdminPageShell>
  )
}
