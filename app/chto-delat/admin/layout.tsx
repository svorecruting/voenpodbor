import { AdminSharedLayout } from "@/components/admin/admin-shared-layout"

export default function ChtoDelatAdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminSharedLayout>{children}</AdminSharedLayout>
}
