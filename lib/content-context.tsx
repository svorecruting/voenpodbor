"use client"

/**
 * SiteContentContext — provides editable site content to all blocks.
 * On the main page it reads from localStorage (falls back to defaults).
 * On the admin page the admin can mutate it via `updateContent`.
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react"
import { DEFAULT_CONTENT } from "./default-content"
import type { SiteContent } from "./content-types"

const STORAGE_KEY = "svo_site_content"

interface ContentContextValue {
  content: SiteContent
  /** Replace a top-level section of the content and persist to localStorage. */
  updateSection: <K extends keyof SiteContent>(key: K, value: SiteContent[K]) => void
  /** Reset everything back to defaults. */
  resetContent: () => void
}

const ContentContext = createContext<ContentContextValue | null>(null)

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(DEFAULT_CONTENT)

  // Hydrate from localStorage once on mount (client-only).
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SiteContent>
        // Deep-merge: keep defaults for any missing keys.
        setContent((prev) => ({ ...prev, ...parsed }))
      }
    } catch {
      // Corrupt storage — ignore and use defaults.
    }
  }, [])

  const updateSection = useCallback(
    <K extends keyof SiteContent>(key: K, value: SiteContent[K]) => {
      setContent((prev) => {
        const next = { ...prev, [key]: value }
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
        } catch {
          // Storage quota exceeded or unavailable — fail silently.
        }
        return next
      })
    },
    []
  )

  const resetContent = useCallback(() => {
    setContent(DEFAULT_CONTENT)
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // ignore
    }
  }, [])

  return (
    <ContentContext.Provider value={{ content, updateSection, resetContent }}>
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
