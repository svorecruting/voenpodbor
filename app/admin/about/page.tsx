"use client"

/**
 * /admin/about — edit the "О компании" (about) page content.
 */

import { AdminPageShell } from "@/components/admin/admin-page-shell"
import { EditableBlock } from "@/components/admin/editable-block"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { AboutBlock } from "@/components/about-block"
import { AboutServicesBlock } from "@/components/about-services-block"
import { AboutOfferBlock } from "@/components/about-offer-block"
import { AboutOrganizationBlock } from "@/components/about-organization-block"
import { ContractFormBlock } from "@/components/contract-form-block"

import { HeaderEditor } from "@/components/admin/block-editors"
import {
  AboutPageEditor,
  AboutServicesEditor,
  AboutOfferEditor,
  AboutOrganizationEditor,
  ContractFormEditor,
} from "@/components/admin/block-editors-secondary"

export default function AdminAboutPage() {
  return (
    <AdminPageShell>
      <EditableBlock label="Хедер" editor={<HeaderEditor />}>
        <SiteHeader />
      </EditableBlock>

      <main className="min-h-screen bg-background">
        <EditableBlock label="О компании" editor={<AboutPageEditor />}>
          <AboutBlock />
        </EditableBlock>

        <EditableBlock label="Наши услуги" editor={<AboutServicesEditor />}>
          <AboutServicesBlock />
        </EditableBlock>

        <EditableBlock label="Что мы предлагаем" editor={<AboutOfferEditor />}>
          <AboutOfferBlock />
        </EditableBlock>

        <EditableBlock label="О нашей организации" editor={<AboutOrganizationEditor />}>
          <AboutOrganizationBlock />
        </EditableBlock>

        <EditableBlock label="Форма заявки" editor={<ContractFormEditor />}>
          <ContractFormBlock />
        </EditableBlock>
      </main>

      <SiteFooter />
    </AdminPageShell>
  )
}
