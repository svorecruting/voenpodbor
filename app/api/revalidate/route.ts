/**
 * On-Demand Revalidation API.
 *
 * Triggers Next.js ISR cache purge for one or all pages.
 * Protected by MY_SECRET_TOKEN to prevent unauthorised cache busting.
 *
 * Usage:
 *   GET /api/revalidate?slug=/&token=<MY_SECRET_TOKEN>
 *   GET /api/revalidate?slug=/viplaty&token=<MY_SECRET_TOKEN>
 *   GET /api/revalidate?slug=all&token=<MY_SECRET_TOKEN>   — revalidates every known route
 *
 * Called automatically by PUT /api/content after every admin save.
 */

import { type NextRequest, NextResponse } from "next/server"
import { revalidatePath } from "next/cache"

// All static routes that cache site content
const ALL_ROUTES = [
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

export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get("token")
  const slug = request.nextUrl.searchParams.get("slug") ?? "/"

  // Token check
  const secret = process.env.MY_SECRET_TOKEN
  if (!secret) {
    console.error("[revalidate] MY_SECRET_TOKEN is not set")
    return NextResponse.json({ error: "Server misconfiguration" }, { status: 500 })
  }
  if (token !== secret) {
    return NextResponse.json({ error: "Invalid token" }, { status: 401 })
  }

  try {
    if (slug === "all") {
      for (const route of ALL_ROUTES) {
        revalidatePath(route)
      }
      // Also revalidate dynamic region pages
      revalidatePath("/region/[slug]", "page")
      return NextResponse.json({ revalidated: true, routes: [...ALL_ROUTES, "/region/[slug]"] })
    }

    revalidatePath(slug)
    return NextResponse.json({ revalidated: true, route: slug })
  } catch (err) {
    console.error("[revalidate] failed:", err)
    return NextResponse.json({ error: "Revalidation failed" }, { status: 500 })
  }
}

// Also accept POST so the content API can call it server-side via fetch
export async function POST(request: NextRequest) {
  return GET(request)
}
