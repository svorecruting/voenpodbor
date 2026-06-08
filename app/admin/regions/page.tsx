"use client"

/**
 * /admin/regions — edit the "Регионы" (regions) page content.
 */

import { AdminPageShell } from "@/components/admin/admin-page-shell"
import { EditableBlock } from "@/components/admin/editable-block"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ContractFormBlock } from "@/components/contract-form-block"
import { RegionsPageBody } from "@/components/regions-page-body"

import { HeaderEditor } from "@/components/admin/block-editors"
import { RegionsPageEditor, ContractFormEditor } from "@/components/admin/block-editors-secondary"

export default function AdminRegionsPage() {
  return (
    <AdminPageShell>
      <EditableBlock label="Хедер" editor={<HeaderEditor />}>
        <SiteHeader />
      </EditableBlock>

      <main className="min-h-screen bg-background">
        <EditableBlock label="Список регионов" editor={<RegionsPageEditor />}>
          <RegionsPageBody />
        </EditableBlock>

        <EditableBlock label="Форма заявки" editor={<ContractFormEditor />}>
          <ContractFormBlock />
        </EditableBlock>
      </main>

      <SiteFooter />
    </AdminPageShell>
  )
}
