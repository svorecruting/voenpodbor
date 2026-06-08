import { AdminSharedLayout } from "@/components/admin/admin-shared-layout"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminSharedLayout>{children}</AdminSharedLayout>
}
