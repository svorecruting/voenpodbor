import type { Metadata } from "next"
import { SiteContentProvider } from "@/lib/content-context"

export const metadata: Metadata = {
  title: "Админ-панель | Контракт на СВО",
  robots: { index: false, follow: false },
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    // Wrap admin subtree with the shared content provider so edits are
    // reflected immediately in all child components on this route.
    <SiteContentProvider>{children}</SiteContentProvider>
  )
}
