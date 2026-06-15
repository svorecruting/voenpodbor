/**
 * Image proxy — backwards-compat redirect for old URLs that used
 * /api/image?pathname=uploads/<name> (Vercel Blob era).
 *
 * On the VPS all uploads live in public/uploads/ and are served directly
 * by Next.js static file serving. This route redirects old URLs to the
 * new direct paths so any stored content URLs continue to work.
 *
 *   GET /api/image?pathname=uploads/<name>
 *     → 301 /uploads/<name>
 */

import { type NextRequest, NextResponse } from "next/server"

export const dynamic = "force-dynamic"

export async function GET(request: NextRequest) {
  const pathname = request.nextUrl.searchParams.get("pathname")

  if (!pathname) {
    return new NextResponse("Missing pathname", { status: 400 })
  }

  // pathname is e.g. "uploads/1718000000-abc123.jpg"
  // strip any leading slash and prepend /
  const cleaned = pathname.replace(/^\/+/, "")
  const target = `/${cleaned}`

  return NextResponse.redirect(new URL(target, request.url), { status: 301 })
}
