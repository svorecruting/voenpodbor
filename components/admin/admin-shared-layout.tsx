"use client"

/**
 * AdminSharedLayout — used by every /[page]/admin sub-route.
 *
 * The /admin/* subtree gets auth from app/admin/layout.tsx (which is a
 * Next.js layout and therefore does NOT re-mount between child routes).
 *
 * For /viplaty/admin, /usloviya/admin, etc. the URL is outside /admin, so
 * the admin layout does not apply. Instead, each page folder has its own
 * admin/layout.tsx that imports this component — giving the same gate,
 * toolbar, and nav behaviour.
 */

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LogOut, RotateCcw, Eye, Save, CheckCircle, AlertCircle, Loader2 } from "lucide-react"

import { SiteContentProvider, useSiteContent } from "@/lib/content-context"
import { useAdminAuth } from "@/lib/use-admin-auth"

const ADMIN_PAGES = [
  { href: "/admin",            label: "Главная" },
  { href: "/viplaty/admin",    label: "Выплаты" },
  { href: "/usloviya/admin",   label: "Условия" },
  { href: "/chto-delat/admin", label: "Что делать" },
  { href: "/vakansii/admin",   label: "Вакансии" },
  { href: "/regions/admin",    label: "Регионы" },
  { href: "/otzivy/admin",     label: "Отзывы" },
  { href: "/faq/admin",        label: "FAQ" },
  { href: "/about/admin",      label: "О компании" },
]

// ---------------------------------------------------------------------------
// Password gate
// ---------------------------------------------------------------------------
function PasswordGate({ onLogin }: { onLogin: (pw: string) => boolean }) {
  const [pw, setPw] = useState("")
  const [error, setError] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!onLogin(pw)) {
      setError(true)
      setPw("")
    }
  }

  return (
    <div className="min-h-screen bg-[#f0f2f5] flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-lg p-10 w-full max-w-sm">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 bg-[#1e1e1e] rounded-md flex items-center justify-center">
            <span className="text-white font-bold text-base leading-none">Z</span>
          </div>
          <span className="font-bold text-sm uppercase tracking-wide text-[#1a1a1a]">
            КОНТРАКТ НА <span className="text-[#c0392b]">СВО</span>
          </span>
        </div>
        <h1 className="text-xl font-bold text-[#1a1a1a] mb-1">Вход в панель управления</h1>
        <p className="text-sm text-gray-400 mb-6">Введите пароль администратора</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            autoFocus
            placeholder="Пароль"
            value={pw}
            onChange={(e) => { setPw(e.target.value); setError(false) }}
            className={`w-full border rounded-lg px-4 py-2.5 text-sm outline-none transition focus:ring-2 ${
              error
                ? "border-[#c0392b] focus:ring-[#c0392b]/30"
                : "border-gray-200 focus:ring-[#c0392b]/30 focus:border-[#c0392b]"
            }`}
          />
          {error && <p className="text-xs text-[#c0392b]">Неверный пароль. Попробуйте снова.</p>}
          <button
            type="submit"
            className="w-full bg-[#c0392b] hover:bg-[#a93226] text-white font-semibold text-sm py-2.5 rounded-lg transition-colors"
          >
            Войти
          </button>
        </form>
        <p className="text-xs text-gray-300 mt-6 text-center">
          Демо-пароль: <span className="font-mono">admin2026</span>
        </p>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Toolbar
// ---------------------------------------------------------------------------
function AdminToolbar({
  onLogout,
  onReset,
  onSave,
}: {
  onLogout: () => void
  onReset: () => void
  onSave: () => void
}) {
  const { saveStatus } = useSiteContent()
  const [resetConfirm, setResetConfirm] = useState(false)

  function handleReset() {
    if (resetConfirm) { onReset(); setResetConfirm(false) }
    else { setResetConfirm(true); setTimeout(() => setResetConfirm(false), 3000) }
  }

  const saveLabel =
    saveStatus === "saving" ? "Сохранение..." :
    saveStatus === "saved"  ? "Сохранено"     :
    saveStatus === "error"  ? "Ошибка"        : "Сохранить"

  const SaveIcon =
    saveStatus === "saving" ? Loader2       :
    saveStatus === "saved"  ? CheckCircle   :
    saveStatus === "error"  ? AlertCircle   : Save

  const saveColor =
    saveStatus === "saving" ? "text-yellow-400" :
    saveStatus === "saved"  ? "text-green-400"  :
    saveStatus === "error"  ? "text-[#c0392b]"  : "text-gray-300 hover:text-white"

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] bg-[#1e1e1e] text-white flex items-center gap-3 px-6 py-2.5 shadow-lg">
      <span className="text-xs font-bold uppercase tracking-widest text-[#c0392b] shrink-0">
        ADMIN MODE
      </span>
      <span className="text-gray-600 text-xs">|</span>
      <p className="text-xs text-gray-400 flex-1 hidden sm:block">
        Наведите на блок и нажмите{" "}
        <span className="text-white font-semibold">Редактировать</span>, чтобы изменить контент
      </p>

      {/* Save button */}
      <button
        onClick={onSave}
        disabled={saveStatus === "saving"}
        className={`flex items-center gap-1.5 text-xs font-semibold transition-colors ${saveColor}`}
      >
        <SaveIcon size={13} className={saveStatus === "saving" ? "animate-spin" : ""} />
        {saveLabel}
      </button>

      <a href="/" target="_blank" rel="noopener noreferrer"
        className="flex items-center gap-1.5 text-xs text-gray-300 hover:text-white transition-colors">
        <Eye size={13} /> Открыть сайт
      </a>
      <button onClick={handleReset}
        className={`flex items-center gap-1.5 text-xs transition-colors ${resetConfirm ? "text-[#c0392b] font-semibold" : "text-gray-300 hover:text-white"}`}>
        <RotateCcw size={13} />
        {resetConfirm ? "Нажмите ещё раз" : "Сбросить"}
      </button>
      <button onClick={onLogout}
        className="flex items-center gap-1.5 text-xs text-gray-300 hover:text-white transition-colors">
        <LogOut size={13} /> Выйти
      </button>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Page nav strip
// ---------------------------------------------------------------------------
function AdminPageNav() {
  const pathname = usePathname()
  return (
    <div className="fixed top-10 left-0 right-0 z-[99] bg-[#2a2a2a] border-t border-[#3a3a3a] flex items-center gap-1 px-6 py-1.5 overflow-x-auto">
      <span className="text-[10px] uppercase tracking-wider text-gray-500 shrink-0 mr-2">
        Страницы:
      </span>
      {ADMIN_PAGES.map((item) => (
        <Link key={item.href} href={item.href}
          className={`text-xs px-2.5 py-1 rounded transition-colors whitespace-nowrap ${
            pathname === item.href
              ? "bg-[#c0392b] text-white"
              : "text-gray-300 hover:bg-[#3a3a3a] hover:text-white"
          }`}>
          {item.label}
        </Link>
      ))}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Inner wrapper (needs context from SiteContentProvider)
// ---------------------------------------------------------------------------
function AdminInner({ children }: { children: React.ReactNode }) {
  const { authed, checked, login, logout } = useAdminAuth()
  const { resetContent } = useSiteContent()

  // Manual save: flush current content to the server immediately.
  // We call the same /api/content PUT the debounce uses, but right away.
  function handleSave() {
    // Trigger persist via a no-op updateSection if nothing is dirty,
    // or just expose persist directly. Since persist is internal to the
    // provider we trigger it by dispatching a custom event the provider listens to.
    window.dispatchEvent(new Event("admin:save"))
  }

  if (!checked) return null
  if (!authed) return <PasswordGate onLogin={login} />

  return (
    <>
      <AdminToolbar onLogout={logout} onReset={resetContent} onSave={handleSave} />
      <AdminPageNav />
      <div className="pt-[72px]">{children}</div>
    </>
  )
}

// ---------------------------------------------------------------------------
// Exported component — use this in each /[page]/admin/layout.tsx
// ---------------------------------------------------------------------------
export function AdminSharedLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteContentProvider>
      <AdminInner>{children}</AdminInner>
    </SiteContentProvider>
  )
}
