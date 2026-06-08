"use client"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { RegionsBlock } from "@/components/regions-block"
import { VacanciesPageBody } from "@/components/vacancies-page-body"
import { SiteContentProvider } from "@/lib/content-context"

export default function VakansiiPage() {
  return (
    <SiteContentProvider>
      <SiteHeader />
      <VacanciesPageBody />
      <RegionsBlock />
      <SiteFooter />
    </SiteContentProvider>
  )
}
