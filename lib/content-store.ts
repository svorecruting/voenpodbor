/**
 * Server-side content store — Vercel Blob.
 *
 * Content is stored as a single public blob at a fixed pathname
 * ("svo-content/content.json"). On first read it falls back to
 * DEFAULT_CONTENT. Writes call put() with addRandomSuffix:false so
 * the URL is always the same key and we never accumulate stale copies.
 *
 * This module is server-only.
 */

import "server-only"
import { put, list, del, get } from "@vercel/blob"
import { DEFAULT_CONTENT } from "./default-content"
import type { SiteContent } from "./content-types"

const BLOB_PATHNAME = "svo-content/content.json"

/**
 * Deep-merge persisted content over defaults so newly added keys (after a
 * deploy) always have a value even if the stored blob predates them.
 * Uses a recursive merge so nested objects (e.g. header) get field-level
 * defaults applied, not wholesale overwritten.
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
  return deepMerge(DEFAULT_CONTENT as unknown as Record<string, unknown>, stored as Record<string, unknown>) as SiteContent
}

/** Read the live content from Blob. Falls back to defaults if absent. */
export async function readContent(): Promise<SiteContent> {
  try {
    const result = await get(BLOB_PATHNAME, { access: "private" })
    if (!result) return DEFAULT_CONTENT

    const text = await new Response(result.stream).text()
    const stored = JSON.parse(text)
    return mergeWithDefaults(stored)
  } catch {
    return DEFAULT_CONTENT
  }
}

/** Persist the full content bag to Blob, overwriting any existing copy. */
export async function writeContent(content: SiteContent): Promise<void> {
  const json = JSON.stringify(content)
  await put(BLOB_PATHNAME, json, {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
  })
}

/** Reset stored content back to defaults by deleting the blob. */
export async function resetContent(): Promise<void> {
  try {
    const { blobs } = await list({ prefix: BLOB_PATHNAME, mode: "folded" })
    if (blobs.length > 0) {
      await del(blobs.map((b) => b.url))
    }
  } catch {
    // Already absent — nothing to do.
  }
}
