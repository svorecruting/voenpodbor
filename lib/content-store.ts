/**
 * Server-side content store — SQLite via Prisma.
 *
 * Content is stored as a single JSON string in the `Page` table under
 * slug = "global". On first read it falls back to DEFAULT_CONTENT.
 * Writes use prisma.page.upsert() so the row is created automatically.
 *
 * This module is server-only.
 */

import "server-only"
import { DEFAULT_CONTENT } from "./default-content"
import type { SiteContent } from "./content-types"

const GLOBAL_SLUG = "global"
const IS_PRODUCTION = process.env.NODE_ENV === "production"

/**
 * Lazily import Prisma only in production so the module doesn't crash
 * in the v0.app preview environment where SQLite / Prisma Client are absent.
 */
async function getPrisma() {
  if (!IS_PRODUCTION) return null
  try {
    const { prisma } = await import("./prisma")
    return prisma
  } catch {
    return null
  }
}

/**
 * Deep-merge persisted content over defaults so newly added keys (after a
 * deploy) always have a value even if the stored JSON predates them.
 */
function deepMerge<T extends Record<string, unknown>>(defaults: T, stored: Partial<T>): T {
  const result = { ...defaults }
  for (const key of Object.keys(stored) as (keyof T)[]) {
    const storedVal = stored[key]
    const defaultVal = defaults[key]
    if (
      storedVal !== null &&
      typeof storedVal === "object" &&
      !Array.isArray(storedVal) &&
      typeof defaultVal === "object" &&
      defaultVal !== null &&
      !Array.isArray(defaultVal)
    ) {
      result[key] = deepMerge(
        defaultVal as Record<string, unknown>,
        storedVal as Record<string, unknown>,
      ) as T[keyof T]
    } else {
      result[key] = storedVal as T[keyof T]
    }
  }
  return result
}

function mergeWithDefaults(stored: Partial<SiteContent> | null): SiteContent {
  if (!stored || typeof stored !== "object") return DEFAULT_CONTENT
  return deepMerge(
    DEFAULT_CONTENT as unknown as Record<string, unknown>,
    stored as Record<string, unknown>,
  ) as SiteContent
}

/** Read the live content from SQLite. Falls back to defaults in dev / on error. */
export async function readContent(): Promise<SiteContent> {
  const db = await getPrisma()
  if (!db) return DEFAULT_CONTENT
  try {
    const row = await db.page.findUnique({ where: { slug: GLOBAL_SLUG } })
    if (!row) return DEFAULT_CONTENT
    const stored = JSON.parse(row.content) as Partial<SiteContent>
    return mergeWithDefaults(stored)
  } catch (err) {
    console.error("[content-store] read failed, using defaults:", err)
    return DEFAULT_CONTENT
  }
}

/** Persist the full content bag to SQLite (no-op in dev). */
export async function writeContent(content: SiteContent): Promise<void> {
  const db = await getPrisma()
  if (!db) return
  const json = JSON.stringify(content)
  await db.page.upsert({
    where: { slug: GLOBAL_SLUG },
    update: { content: json },
    create: { slug: GLOBAL_SLUG, content: json },
  })
}

/** Reset stored content back to defaults by deleting the row (no-op in dev). */
export async function resetContent(): Promise<void> {
  const db = await getPrisma()
  if (!db) return
  await db.page.deleteMany({ where: { slug: GLOBAL_SLUG } })
}
