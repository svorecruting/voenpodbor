/**
 * Image upload API — saves an uploaded image to Vercel Blob and returns
 * a signed download URL served through /api/image proxy.
 *
 *   POST /api/upload   (multipart/form-data, field "file")
 *     → { url: "/api/image?pathname=uploads/<name>" }
 */

import { NextResponse } from "next/server"
import { put } from "@vercel/blob"
import crypto from "node:crypto"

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

    const name = `uploads/${Date.now()}-${crypto.randomBytes(6).toString("hex")}.${ext}`
    const blob = await put(name, file, {
      access: "private",
      addRandomSuffix: false,
      contentType: file.type,
    })

    // Return a proxy URL so the private blob is accessible in <img> tags.
    const proxyUrl = `/api/image?pathname=${encodeURIComponent(blob.pathname)}`
    return NextResponse.json({ url: proxyUrl })
  } catch (err) {
    console.error("[upload] failed:", err)
    return NextResponse.json({ error: "Не удалось загрузить файл" }, { status: 500 })
  }
}
