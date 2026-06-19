/**
 * Image upload API — saves an uploaded image to public/uploads/ on the
 * local server disk and records the path in SQLite via Prisma.
 *
 *   POST /api/upload   (multipart/form-data, field "file")
 *     → { url: "/uploads/<filename>" }
 *
 * The returned URL is a plain public path served by Next.js static file
 * serving, so no proxy route is needed.
 */

import { NextResponse } from "next/server"
import crypto from "node:crypto"

export const dynamic = "force-dynamic"

const IS_PRODUCTION = process.env.NODE_ENV === "production"
const MAX_BYTES = 8 * 1024 * 1024 // 8 MB
const ALLOWED: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/svg+xml": "svg",
  "image/avif": "avif",
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const file = formData.get("file")

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "Файл не получен" }, { status: 400 })
    }

    const ext = ALLOWED[file.type]
    if (!ext) {
      return NextResponse.json(
        { error: "Недопустимый тип файла. Разрешены: JPG, PNG, WebP, GIF, SVG, AVIF." },
        { status: 415 },
      )
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: "Файл слишком большой (макс. 8 МБ)" }, { status: 413 })
    }

    const filename = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}.${ext}`
    const publicPath = `/uploads/${filename}`

    if (IS_PRODUCTION) {
      // On VPS: write to disk and record in SQLite
      const { writeFile, mkdir } = await import("node:fs/promises")
      const { join } = await import("node:path")
      const { prisma } = await import("@/lib/prisma")

      const uploadsDir = join(process.cwd(), "public", "uploads")
      await mkdir(uploadsDir, { recursive: true })
      await writeFile(join(uploadsDir, filename), Buffer.from(await file.arrayBuffer()))

      await prisma.upload.create({
        data: { filename, path: publicPath, mimeType: file.type, sizeBytes: file.size },
      })
    }
    // In dev (v0.app preview): skip disk/db, just return the would-be URL
    return NextResponse.json({ url: publicPath })
  } catch (err) {
    console.error("[upload] failed:", err)
    return NextResponse.json({ error: "Не удалось загрузить файл" }, { status: 500 })
  }
}
