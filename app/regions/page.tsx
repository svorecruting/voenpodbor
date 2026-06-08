import { SiteContentProvider } from "@/lib/content-context"
import { RegionsPageContent } from "@/components/regions-page-content"

export const metadata = {
  title: "Регионы — Контракт на СВО",
  description: "Выберите регион для прохождения службы по контракту. Пункты отбора по всей России.",
}

export default function RegionsPage() {
  return (
    <SiteContentProvider>
      <RegionsPageContent />
    </SiteContentProvider>
  )
}
