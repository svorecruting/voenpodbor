/**
 * Image upload API — saves an uploaded image to /public/uploads and returns
 * its public URL (Вариант А: файлы на диске сервера).
 *
 *   POST /api/upload   (multipart/form-data, field "file")
 *     → { url: "/uploads/<name>" }
 *
 * On Beget make sure /public/uploads stays writable and is preserved across
 * redeploys.
 */

import { NextResponse } from "next/server"
import { promises as fs } from "node:fs"
import path from "node:path"
import crypto from "node:crypto"

export const dynamic = "force-dynamic"

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads")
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

    const buffer = Buffer.from(await file.arrayBuffer())
    await fs.mkdir(UPLOAD_DIR, { recursive: true })

    const name = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}.${ext}`
    await fs.writeFile(path.join(UPLOAD_DIR, name), buffer)

    return NextResponse.json({ url: `/uploads/${name}` })
  } catch (err) {
    console.error("[v0] Upload failed:", err)
    return NextResponse.json({ error: "Не удалось загрузить файл" }, { status: 500 })
  }
}
