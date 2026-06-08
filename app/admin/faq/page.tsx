"use client"

/**
 * /admin/faq — edit the "Часто задаваемые вопросы" (FAQ) page content.
 */

import { AdminPageShell } from "@/components/admin/admin-page-shell"
import { EditableBlock } from "@/components/admin/editable-block"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FaqBlock } from "@/components/faq-block"

import { HeaderEditor, FaqEditor } from "@/components/admin/block-editors"

export default function AdminFaqPage() {
  return (
    <AdminPageShell>
      <EditableBlock label="Хедер" editor={<HeaderEditor />}>
        <SiteHeader />
      </EditableBlock>

      <main className="min-h-screen bg-background">
        <EditableBlock label="Часто задаваемые вопросы" editor={<FaqEditor />}>
          <FaqBlock />
        </EditableBlock>
      </main>

      <SiteFooter />
    </AdminPageShell>
  )
}
