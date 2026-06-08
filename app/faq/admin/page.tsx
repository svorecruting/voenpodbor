"use client"

import { EditableBlock } from "@/components/admin/editable-block"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FaqBlock } from "@/components/faq-block"

import { HeaderEditor, FaqEditor } from "@/components/admin/block-editors"

export default function FaqAdminPage() {
  return (
    <>
      <EditableBlock label="Хедер" editor={<HeaderEditor />}>
        <SiteHeader />
      </EditableBlock>

      <main className="min-h-screen bg-background">
        <EditableBlock label="Часто задаваемые вопросы" editor={<FaqEditor />}>
          <FaqBlock />
        </EditableBlock>
      </main>

      <SiteFooter />
    </>
  )
}
