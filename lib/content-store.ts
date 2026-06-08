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
 */
function mergeWithDefaults(stored: Partial<SiteContent> | null): SiteContent {
  if (!stored || typeof stored !== "object") return DEFAULT_CONTENT
  return { ...DEFAULT_CONTENT, ...stored } as SiteContent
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
