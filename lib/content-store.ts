/**
 * Server-side content store (Вариант А — JSON-файл на сервере).
 *
 * The live site content lives in `data/content.json`. On first read the file
 * is seeded from DEFAULT_CONTENT. Writes are atomic (write to a temp file then
 * rename) so a crash mid-write can't corrupt the live file.
 *
 * This module is server-only — it uses the Node `fs` API and must never be
 * imported from a client component.
 */

import "server-only"
import { promises as fs } from "node:fs"
import path from "node:path"
import { DEFAULT_CONTENT } from "./default-content"
import type { SiteContent } from "./content-types"

const DATA_DIR = path.join(process.cwd(), "data")
const CONTENT_FILE = path.join(DATA_DIR, "content.json")

/** Ensure the data directory exists. */
async function ensureDir() {
  await fs.mkdir(DATA_DIR, { recursive: true })
}

/**
 * Deep-merge persisted content over defaults so newly added keys (after a
 * deploy) always have a value even if the stored file predates them.
 */
function mergeWithDefaults(stored: Partial<SiteContent> | null): SiteContent {
  if (!stored || typeof stored !== "object") return DEFAULT_CONTENT
  return { ...DEFAULT_CONTENT, ...stored } as SiteContent
}

/** Read the live content. Falls back to defaults if the file is missing. */
export async function readContent(): Promise<SiteContent> {
  try {
    const raw = await fs.readFile(CONTENT_FILE, "utf8")
    return mergeWithDefaults(JSON.parse(raw))
  } catch {
    // File missing or corrupt — return defaults (do not throw).
    return DEFAULT_CONTENT
  }
}

/** Atomically persist the full content bag to disk. */
export async function writeContent(content: SiteContent): Promise<void> {
  await ensureDir()
  const tmp = path.join(DATA_DIR, `content.${Date.now()}.tmp`)
  const json = JSON.stringify(content, null, 2)
  await fs.writeFile(tmp, json, "utf8")
  await fs.rename(tmp, CONTENT_FILE)
}

/** Reset the stored content back to defaults by removing the file. */
export async function resetContent(): Promise<void> {
  try {
    await fs.unlink(CONTENT_FILE)
  } catch {
    // Already absent — nothing to do.
  }
}
