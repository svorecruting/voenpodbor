"use client"

/**
 * /admin/usloviya — edit the "Условия" (conditions) page content.
 */

import { AdminPageShell } from "@/components/admin/admin-page-shell"
import { EditableBlock } from "@/components/admin/editable-block"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ContractConditionsBlock } from "@/components/contract-conditions-block"
import { FederalBenefitsBlock } from "@/components/federal-benefits-block"
import { VeteranBenefitsBlock } from "@/components/veteran-benefits-block"
import { AdditionalBenefitsBlock } from "@/components/additional-benefits-block"
import { HowToSignBlock } from "@/components/how-to-sign-block"
import { ContractFormBlock } from "@/components/contract-form-block"

import { HeaderEditor } from "@/components/admin/block-editors"
import {
  ContractConditionsEditor,
  FederalBenefitsEditor,
  VeteranBenefitsEditor,
  AdditionalBenefitsEditor,
  HowToSignEditor,
  ContractFormEditor,
} from "@/components/admin/block-editors-secondary"

export default function AdminUsloviyaPage() {
  return (
    <AdminPageShell>
      <EditableBlock label="Хедер" editor={<HeaderEditor />}>
        <SiteHeader />
      </EditableBlock>

      <main className="min-h-screen bg-background">
        <EditableBlock label="Условия контракта" editor={<ContractConditionsEditor />}>
          <ContractConditionsBlock />
        </EditableBlock>

        <EditableBlock label="Федеральные льготы" editor={<FederalBenefitsEditor />}>
          <FederalBenefitsBlock />
        </EditableBlock>

        <EditableBlock label="Льготы ветеранам" editor={<VeteranBenefitsEditor />}>
          <VeteranBenefitsBlock />
        </EditableBlock>

        <EditableBlock label="Дополнительные льготы" editor={<AdditionalBenefitsEditor />}>
          <AdditionalBenefitsBlock />
        </EditableBlock>

        <EditableBlock label="Как заключить контракт" editor={<HowToSignEditor />}>
          <HowToSignBlock hideTitle />
        </EditableBlock>

        <EditableBlock label="Форма заявки" editor={<ContractFormEditor />}>
          <ContractFormBlock />
        </EditableBlock>
      </main>

      <SiteFooter />
    </AdminPageShell>
  )
}
