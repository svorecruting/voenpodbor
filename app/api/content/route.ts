/**
 * Content API — reads and writes the live site content (data/content.json).
 *
 *   GET    /api/content   → returns the current SiteContent
 *   PUT    /api/content   → overwrites the full SiteContent (admin)
 *   DELETE /api/content   → resets content back to defaults (admin)
 *
 * The store is a single JSON file on the server (Вариант А). Writes are
 * dynamic, so this route opts out of static caching.
 */

import { NextResponse } from "next/server"
import { revalidatePath } from "next/cache"
import { readContent, writeContent, resetContent } from "@/lib/content-store"
import type { SiteContent } from "@/lib/content-types"

// Routes that depend on global SiteContent
const CONTENT_ROUTES = [
  "/",
  "/usloviya",
  "/chto-delat",
  "/viplaty",
  "/vakansii",
  "/regions",
  "/otzivy",
  "/faq",
  "/about",
]

export const dynamic = "force-dynamic"

export async function GET() {
  const content = await readContent()
  return NextResponse.json(content)
}

export async function PUT(request: Request) {
  try {
    const body = (await request.json()) as SiteContent
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid content payload" }, { status: 400 })
    }
    await writeContent(body)
    // Purge ISR cache for all content-dependent routes
    for (const route of CONTENT_ROUTES) revalidatePath(route)
    revalidatePath("/region/[slug]", "page")
    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error("[v0] Failed to write content:", err)
    return NextResponse.json({ error: "Failed to save content" }, { status: 500 })
  }
}

export async function DELETE() {
  try {
    await resetContent()
    const content = await readContent()
    return NextResponse.json(content)
  } catch (err) {
    console.error("[v0] Failed to reset content:", err)
    return NextResponse.json({ error: "Failed to reset content" }, { status: 500 })
  }
}
