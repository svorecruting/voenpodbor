"use client"

/**
 * AdminShell — shared chrome for every per-page admin route.
 *
 * Wraps page content with:
 *  - a password gate (sessionStorage-backed, shared across all admin pages),
 *  - a sticky toolbar with save-status, "open site", reset and logout,
 *  - top padding so content clears the fixed toolbar.
 *
 * Usage: render the real page blocks (wrapped in <EditableBlock>) as children.
 */

import { useState, type ReactNode } from "react"
import { LogOut, RotateCcw, Eye, Check, Loader2, AlertCircle } from "lucide-react"
import { useAdminAuth } from "@/lib/use-admin-auth"
import { useSiteContent } from "@/lib/content-context"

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
            КОНТРАКТ НА <span className="text-[#4d675a]">СВО</span>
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
            onChange={(e) => {
              setPw(e.target.value)
              setError(false)
            }}
            className={`w-full border rounded-lg px-4 py-2.5 text-sm outline-none transition focus:ring-2 ${
              error
                ? "border-[#4d675a] focus:ring-[#4d675a]/30"
                : "border-gray-200 focus:ring-[#4d675a]/30 focus:border-[#4d675a]"
            }`}
          />
          {error && <p className="text-xs text-[#4d675a]">Неверный пароль. Попробуйте снова.</p>}
          <button
            type="submit"
            className="w-full bg-[#4d675a] hover:bg-[#3f5449] text-white font-semibold text-sm py-2.5 rounded-lg transition-colors"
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
// Save-status indicator
// ---------------------------------------------------------------------------
function SaveStatus() {
  const { saveStatus } = useSiteContent()
  if (saveStatus === "saving")
    return (
      <span className="flex items-center gap-1.5 text-xs text-gray-300">
        <Loader2 size={13} className="animate-spin" /> Сохранение…
      </span>
    )
  if (saveStatus === "saved")
    return (
      <span className="flex items-center gap-1.5 text-xs text-green-400">
        <Check size={13} /> Сохранено
      </span>
    )
  if (saveStatus === "error")
    return (
      <span className="flex items-center gap-1.5 text-xs text-[#5e7d6e]">
        <AlertCircle size={13} /> Ошибка сохранения
      </span>
    )
  return null
}

// ---------------------------------------------------------------------------
// Toolbar
// ---------------------------------------------------------------------------
function AdminToolbar({
  pageTitle,
  onLogout,
  onReset,
}: {
  pageTitle: string
  onLogout: () => void
  onReset: () => void
}) {
  const [resetConfirm, setResetConfirm] = useState(false)

  function handleReset() {
    if (resetConfirm) {
      onReset()
      setResetConfirm(false)
    } else {
      setResetConfirm(true)
      setTimeout(() => setResetConfirm(false), 3000)
    }
  }

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] bg-[#1e1e1e] text-white flex items-center gap-3 px-6 py-2.5 shadow-lg">
      <span className="text-xs font-bold uppercase tracking-widest text-[#4d675a] shrink-0">
        ADMIN
      </span>
      <span className="text-gray-600 text-xs">|</span>
      <span className="text-xs text-white font-semibold shrink-0">{pageTitle}</span>
      <span className="text-gray-600 text-xs hidden sm:inline">|</span>
      <p className="text-xs text-gray-400 flex-1 hidden sm:block">
        Наведите на блок и нажмите <span className="text-white font-semibold">Редактировать</span>
      </p>

      <SaveStatus />

      <a
        href="/admin"
        className="flex items-center gap-1.5 text-xs text-gray-300 hover:text-white transition-colors"
      >
        Все страницы
      </a>

      <a
        href="/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1.5 text-xs text-gray-300 hover:text-white transition-colors"
      >
        <Eye size={13} />
        <span className="hidden md:inline">Открыть сайт</span>
      </a>

      <button
        onClick={handleReset}
        className={`flex items-center gap-1.5 text-xs transition-colors ${
          resetConfirm ? "text-[#4d675a] font-semibold" : "text-gray-300 hover:text-white"
        }`}
      >
        <RotateCcw size={13} />
        {resetConfirm ? "Ещё раз для сброса" : <span className="hidden md:inline">Сбросить</span>}
      </button>

      <button
        onClick={onLogout}
        className="flex items-center gap-1.5 text-xs text-gray-300 hover:text-white transition-colors"
      >
        <LogOut size={13} />
        <span className="hidden md:inline">Выйти</span>
      </button>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Shell
// ---------------------------------------------------------------------------
export function AdminShell({
  pageTitle,
  children,
}: {
  pageTitle: string
  children: ReactNode
}) {
  const { authed, checked, login, logout } = useAdminAuth()
  const { resetContent } = useSiteContent()

  if (!checked) return null
  if (!authed) return <PasswordGate onLogin={login} />

  return (
    <>
      <AdminToolbar pageTitle={pageTitle} onLogout={logout} onReset={resetContent} />
      <div className="pt-10">{children}</div>
    </>
  )
}
