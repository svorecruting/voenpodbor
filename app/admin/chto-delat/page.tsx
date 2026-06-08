"use client"

/**
 * /admin/chto-delat — edit the "Что делать" (how-to) page content.
 */

import { AdminPageShell } from "@/components/admin/admin-page-shell"
import { EditableBlock } from "@/components/admin/editable-block"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { HowToSignBlock } from "@/components/how-to-sign-block"
import { DocumentsBlock } from "@/components/documents-block"
import { MedicalExamBlock } from "@/components/medical-exam-block"
import { ContractSigningBlock } from "@/components/contract-signing-block"
import { WhereToGoBlock } from "@/components/where-to-go-block"
import { ContractFormBlock } from "@/components/contract-form-block"

import { HeaderEditor, DocumentsEditor } from "@/components/admin/block-editors"
import {
  HowToSignEditor,
  MedicalExamEditor,
  ContractSigningEditor,
  WhereToGoEditor,
  ContractFormEditor,
} from "@/components/admin/block-editors-secondary"

export default function AdminChtoDelatPage() {
  return (
    <AdminPageShell>
      <EditableBlock label="Хедер" editor={<HeaderEditor />}>
        <SiteHeader />
      </EditableBlock>

      <main className="min-h-screen bg-background">
        <EditableBlock label="Как подписать контракт" editor={<HowToSignEditor />}>
          <HowToSignBlock />
        </EditableBlock>

        <EditableBlock label="Необходимые документы" editor={<DocumentsEditor />}>
          <DocumentsBlock />
        </EditableBlock>

        <EditableBlock label="Медицинское обследование" editor={<MedicalExamEditor />}>
          <MedicalExamBlock />
        </EditableBlock>

        <EditableBlock label="Подписание контракта" editor={<ContractSigningEditor />}>
          <ContractSigningBlock />
        </EditableBlock>

        <EditableBlock label="Куда обратиться" editor={<WhereToGoEditor />}>
          <WhereToGoBlock />
        </EditableBlock>

        <EditableBlock label="Форма заявки" editor={<ContractFormEditor />}>
          <ContractFormBlock />
        </EditableBlock>
      </main>

      <SiteFooter />
    </AdminPageShell>
  )
}
