"use client"

/**
 * /admin/otzivy — edit the "Отзывы" (reviews) page content.
 */

import { AdminPageShell } from "@/components/admin/admin-page-shell"
import { EditableBlock } from "@/components/admin/editable-block"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ReviewsBlock } from "@/components/reviews-block"
import { ContractFormBlock } from "@/components/contract-form-block"

import { HeaderEditor, ReviewsEditor } from "@/components/admin/block-editors"
import { ContractFormEditor } from "@/components/admin/block-editors-secondary"

export default function AdminOtziviPage() {
  return (
    <AdminPageShell>
      <EditableBlock label="Хедер" editor={<HeaderEditor />}>
        <SiteHeader />
      </EditableBlock>

      <main className="min-h-screen bg-background">
        <EditableBlock label="Отзывы" editor={<ReviewsEditor />}>
          <ReviewsBlock />
        </EditableBlock>

        <EditableBlock label="Форма заявки" editor={<ContractFormEditor />}>
          <ContractFormBlock />
        </EditableBlock>
      </main>

      <SiteFooter />
    </AdminPageShell>
  )
}
