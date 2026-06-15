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
import { writeFile, mkdir } from "node:fs/promises"
import { join } from "node:path"
import crypto from "node:crypto"
import { prisma } from "@/lib/prisma"

export const dynamic = "force-dynamic"

const MAX_BYTES = 8 * 1024 * 1024 // 8 MB
const ALLOWED: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/svg+xml": "svg",
  "image/avif": "avif",
}

// Absolute path to the uploads directory on disk
const UPLOADS_DIR = join(process.cwd(), "public", "uploads")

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

    // Ensure the uploads directory exists
    await mkdir(UPLOADS_DIR, { recursive: true })

    // Generate a unique filename
    const filename = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}.${ext}`
    const filePath = join(UPLOADS_DIR, filename)

    // Write file to disk
    const buffer = Buffer.from(await file.arrayBuffer())
    await writeFile(filePath, buffer)

    // The public URL — Next.js serves /public/* as static files
    const publicPath = `/uploads/${filename}`

    // Record in SQLite so we can track uploads and clean up later
    await prisma.upload.create({
      data: {
        filename,
        path: publicPath,
        mimeType: file.type,
        sizeBytes: file.size,
      },
    })

    return NextResponse.json({ url: publicPath })
  } catch (err) {
    console.error("[upload] failed:", err)
    return NextResponse.json({ error: "Не удалось загрузить файл" }, { status: 500 })
  }
}
