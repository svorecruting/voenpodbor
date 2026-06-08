"use client"

import { EditableBlock } from "@/components/admin/editable-block"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { RegionsPageBody } from "@/components/regions-page-body"

import { HeaderEditor } from "@/components/admin/block-editors"
import { RegionsPageEditor } from "@/components/admin/block-editors-secondary"

export default function RegionsAdminPage() {
  return (
    <>
      <EditableBlock label="Хедер" editor={<HeaderEditor />}>
        <SiteHeader />
      </EditableBlock>

      <EditableBlock label="Список регионов" editor={<RegionsPageEditor />}>
        <RegionsPageBody />
      </EditableBlock>

      <SiteFooter />
    </>
  )
}
