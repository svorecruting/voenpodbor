"use client"

/**
 * /admin/viplaty — edit the "Выплаты" (payments) page content.
 */

import { AdminPageShell } from "@/components/admin/admin-page-shell"
import { EditableBlock } from "@/components/admin/editable-block"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PaymentsBlock } from "@/components/payments-block"
import { PaymentsTableBlock } from "@/components/payments-table-block"
import { PaymentsTabsBlock } from "@/components/payments-tabs-block"
import { EquipmentBlock } from "@/components/equipment-block"
import { EquipmentListBlock } from "@/components/equipment-list-block"
import { ContractFormBlock } from "@/components/contract-form-block"

import { HeaderEditor, PaymentsEditor, EquipmentEditor } from "@/components/admin/block-editors"
import {
  PaymentsTableEditor,
  PaymentsTabsEditor,
  EquipmentListEditor,
  ContractFormEditor,
} from "@/components/admin/block-editors-secondary"

export default function AdminViplatyPage() {
  return (
    <AdminPageShell>
      <EditableBlock label="Хедер" editor={<HeaderEditor />}>
        <SiteHeader />
      </EditableBlock>

      <main className="min-h-screen bg-background">
        <EditableBlock label="Денежные выплаты" editor={<PaymentsEditor />}>
          <PaymentsBlock />
        </EditableBlock>

        <EditableBlock label="Выплаты по регионам" editor={<PaymentsTableEditor />}>
          <PaymentsTableBlock />
        </EditableBlock>

        <EditableBlock label="Выплаты за достижения" editor={<PaymentsTabsEditor />}>
          <PaymentsTabsBlock />
        </EditableBlock>

        <EditableBlock label="Экипировка" editor={<EquipmentEditor />}>
          <EquipmentBlock />
        </EditableBlock>

        <EditableBlock label="Список экипировки" editor={<EquipmentListEditor />}>
          <EquipmentListBlock />
        </EditableBlock>

        <EditableBlock label="Форма заявки" editor={<ContractFormEditor />}>
          <ContractFormBlock />
        </EditableBlock>
      </main>

      <SiteFooter />
    </AdminPageShell>
  )
}
