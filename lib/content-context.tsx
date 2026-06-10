"use client"

/**
 * SiteContentContext — provides editable site content to all blocks.
 *
 * Content lives in a JSON file on the server (data/content.json). On mount the
 * provider fetches it from /api/content. Admin edits update local state
 * optimistically (so the change is visible instantly) and are persisted to the
 * server via a debounced PUT. Because the live data is server-side, edits are
 * visible to every visitor on their next page load.
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react"
import { DEFAULT_CONTENT } from "./default-content"
import type { SiteContent } from "./content-types"

type SaveStatus = "idle" | "saving" | "saved" | "error"

interface ContentContextValue {
  content: SiteContent
  /** Replace a top-level section of the content and persist to the server. */
  updateSection: <K extends keyof SiteContent>(key: K, value: SiteContent[K]) => void
  /** Reset everything back to defaults (server-side). */
  resetContent: () => Promise<void>
  /** Immediately flush current content to the server (manual save). */
  persistNow: () => void
  /** True until the initial server fetch resolves. */
  loaded: boolean
  /** Current persistence status, for admin UI feedback. */
  saveStatus: SaveStatus
}

const ContentContext = createContext<ContentContextValue | null>(null)

export function SiteContentProvider({
  children,
  initialContent,
}: {
  children: ReactNode
  /**
   * Server-rendered content, read from Blob in the root layout. When provided,
   * the very first paint already has the real content (critical for LCP — the
   * hero no longer waits for a client-side fetch round-trip).
   */
  initialContent?: SiteContent
}) {
  const [content, setContent] = useState<SiteContent>(initialContent ?? DEFAULT_CONTENT)
  // If we were given server content, we're effectively loaded from the start.
  const [loaded, setLoaded] = useState(Boolean(initialContent))
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle")

  // Keep a ref to the latest content so the debounced saver always sends the
  // freshest value without being recreated on every change.
  const latest = useRef<SiteContent>(content)
  latest.current = content
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Fetch live content from the server once on mount.
  //
  // When initialContent is provided (SSR path), the first paint is already
  // correct, so we defer the sync fetch until after the browser has painted
  // (setTimeout 0). This keeps LCP fast while ensuring the admin always sees
  // the latest saved content — including images changed in a previous session.
  useEffect(() => {
    let cancelled = false

    const run = () => {
      fetch("/api/content")
        .then((res) => (res.ok ? res.json() : Promise.reject(new Error("fetch failed"))))
        .then((data: SiteContent) => {
          if (!cancelled) setContent((prev) => ({ ...prev, ...data }))
        })
        .catch(() => {
          // Network/server error — keep current state so the site still renders.
        })
        .finally(() => {
          if (!cancelled) setLoaded(true)
        })
    }

    if (initialContent) {
      // Already have server content — defer the sync so it never delays LCP.
      const timer = setTimeout(run, 0)
      return () => {
        cancelled = true
        clearTimeout(timer)
      }
    }

    run()
    return () => {
      cancelled = true
    }
  }, [initialContent])

  const persist = useCallback(() => {
    setSaveStatus("saving")
    fetch("/api/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(latest.current),
    })
      .then((res) => {
        if (!res.ok) throw new Error("save failed")
        setSaveStatus("saved")
        // Drop the "saved" badge after a moment.
        setTimeout(() => setSaveStatus("idle"), 1500)
      })
      .catch(() => setSaveStatus("error"))
  }, [])

  const updateSection = useCallback(
    <K extends keyof SiteContent>(key: K, value: SiteContent[K]) => {
      setContent((prev) => ({ ...prev, [key]: value }))
      // Debounce server writes so rapid typing doesn't hammer the API.
      if (saveTimer.current) clearTimeout(saveTimer.current)
      saveTimer.current = setTimeout(persist, 600)
    },
    [persist],
  )

  const resetContent = useCallback(async () => {
    setSaveStatus("saving")
    try {
      const res = await fetch("/api/content", { method: "DELETE" })
      if (!res.ok) throw new Error("reset failed")
      const data = (await res.json()) as SiteContent
      setContent(data)
      setSaveStatus("saved")
      setTimeout(() => setSaveStatus("idle"), 1500)
    } catch {
      setSaveStatus("error")
    }
  }, [])

  // Listen for the admin:save event fired by the toolbar Save button.
  useEffect(() => {
    const handler = () => persist()
    window.addEventListener("admin:save", handler)
    return () => window.removeEventListener("admin:save", handler)
  }, [persist])

  return (
    <ContentContext.Provider
      value={{ content, updateSection, resetContent, persistNow: persist, loaded, saveStatus }}
    >
      {children}
    </ContentContext.Provider>
  )
}

/** Hook — throws if used outside of SiteContentProvider. */
export function useSiteContent(): ContentContextValue {
  const ctx = useContext(ContentContext)
  if (!ctx) {
    throw new Error("useSiteContent must be used inside <SiteContentProvider>")
  }
  return ctx
}
