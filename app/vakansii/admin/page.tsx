"use client"

import { EditableBlock } from "@/components/admin/editable-block"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { RegionsBlock } from "@/components/regions-block"
import { VacanciesPageBody } from "@/components/vacancies-page-body"

import { HeaderEditor, RegionsEditor } from "@/components/admin/block-editors"
import { VacanciesPageEditor } from "@/components/admin/block-editors-secondary"

export default function VakansiiAdminPage() {
  return (
    <>
      <EditableBlock label="Хедер" editor={<HeaderEditor />}>
        <SiteHeader />
      </EditableBlock>

      <EditableBlock label="Вакансии и описания" editor={<VacanciesPageEditor />}>
        <VacanciesPageBody />
      </EditableBlock>

      <EditableBlock label="Регионы" editor={<RegionsEditor />}>
        <RegionsBlock />
      </EditableBlock>

      <SiteFooter />
    </>
  )
}
