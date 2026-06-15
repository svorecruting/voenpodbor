/**
 * import-csv.js — One-time data migration from Supabase CSV export to SQLite.
 *
 * Usage:
 *   1. Export your Supabase table(s) as CSV from the Supabase Dashboard
 *      (Table Editor → Export to CSV).
 *   2. Place the CSV file(s) next to this script or pass the path as an arg.
 *   3. Run:
 *        node --env-file=.env.production.local scripts/import-csv.js \
 *             --file=./export-pages.csv \
 *             --table=pages
 *
 * Supported --table values:
 *   pages    — imports into the Page model (slug + content JSON)
 *   uploads  — imports into the Upload model (filename, path, mimeType, sizeBytes)
 *
 * CSV column names must match the Prisma model field names exactly
 * (Supabase exports use the column name as the header).
 *
 * Requirements: @prisma/client must be generated (npx prisma generate).
 */

"use strict"

const fs = require("node:fs")
const path = require("node:path")
const readline = require("node:readline")
const { PrismaClient } = require("@prisma/client")

const prisma = new PrismaClient()

// ---------------------------------------------------------------------------
// CLI argument parsing
// ---------------------------------------------------------------------------
function getArg(name) {
  const arg = process.argv.find((a) => a.startsWith(`--${name}=`))
  return arg ? arg.split("=").slice(1).join("=") : null
}

const csvFile = getArg("file")
const tableName = getArg("table") ?? "pages"

if (!csvFile) {
  console.error("Usage: node scripts/import-csv.js --file=<path-to.csv> [--table=pages|uploads]")
  process.exit(1)
}

const resolvedFile = path.resolve(process.cwd(), csvFile)
if (!fs.existsSync(resolvedFile)) {
  console.error(`File not found: ${resolvedFile}`)
  process.exit(1)
}

// ---------------------------------------------------------------------------
// CSV parser (handles quoted fields with commas / newlines inside quotes)
// ---------------------------------------------------------------------------
function parseCSV(text) {
  const lines = []
  let current = ""
  let inQuotes = false

  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (ch === '"') {
      if (inQuotes && text[i + 1] === '"') {
        current += '"'
        i++
      } else {
        inQuotes = !inQuotes
      }
    } else if (ch === "\n" && !inQuotes) {
      lines.push(current)
      current = ""
    } else {
      current += ch
    }
  }
  if (current.trim()) lines.push(current)

  const rows = lines.map((line) => {
    const fields = []
    let field = ""
    let inQ = false
    for (let i = 0; i < line.length; i++) {
      const ch = line[i]
      if (ch === '"') {
        if (inQ && line[i + 1] === '"') { field += '"'; i++ }
        else inQ = !inQ
      } else if (ch === "," && !inQ) {
        fields.push(field)
        field = ""
      } else {
        field += ch
      }
    }
    fields.push(field)
    return fields
  })

  if (rows.length < 2) return []
  const headers = rows[0]
  return rows.slice(1).map((row) => {
    const obj = {}
    headers.forEach((h, i) => { obj[h.trim()] = (row[i] ?? "").trim() })
    return obj
  })
}

// ---------------------------------------------------------------------------
// Importers
// ---------------------------------------------------------------------------
async function importPages(rows) {
  let created = 0
  let updated = 0
  let errors = 0

  for (const row of rows) {
    const slug = row.slug
    const content = row.content

    if (!slug || !content) {
      console.warn("  Skipping row — missing slug or content:", row)
      errors++
      continue
    }

    // Validate that content is valid JSON
    try { JSON.parse(content) } catch {
      console.warn(`  Skipping slug="${slug}" — content is not valid JSON`)
      errors++
      continue
    }

    const existing = await prisma.page.findUnique({ where: { slug } })
    if (existing) {
      await prisma.page.update({ where: { slug }, data: { content } })
      updated++
    } else {
      await prisma.page.create({ data: { slug, content } })
      created++
    }
    console.log(`  [Page] slug="${slug}" — ${existing ? "updated" : "created"}`)
  }

  return { created, updated, errors }
}

async function importUploads(rows) {
  let created = 0
  let skipped = 0

  for (const row of rows) {
    const { filename, path: filePath, mimeType, sizeBytes } = row

    if (!filename || !filePath) {
      console.warn("  Skipping row — missing filename or path:", row)
      skipped++
      continue
    }

    const existing = await prisma.upload.findUnique({ where: { path: filePath } })
    if (existing) {
      console.log(`  [Upload] path="${filePath}" — already exists, skipping`)
      skipped++
      continue
    }

    await prisma.upload.create({
      data: {
        filename,
        path: filePath,
        mimeType: mimeType ?? "application/octet-stream",
        sizeBytes: parseInt(sizeBytes ?? "0", 10),
      },
    })
    console.log(`  [Upload] path="${filePath}" — created`)
    created++
  }

  return { created, skipped }
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main() {
  console.log(`\nImporting CSV: ${resolvedFile}`)
  console.log(`Target table : ${tableName}\n`)

  const text = fs.readFileSync(resolvedFile, "utf-8")
  const rows = parseCSV(text)

  if (rows.length === 0) {
    console.warn("No data rows found in CSV. Check the file format.")
    return
  }

  console.log(`Parsed ${rows.length} row(s). Starting import...\n`)

  let result
  if (tableName === "pages") {
    result = await importPages(rows)
    console.log(`\nDone. Created: ${result.created}, Updated: ${result.updated}, Errors: ${result.errors}`)
  } else if (tableName === "uploads") {
    result = await importUploads(rows)
    console.log(`\nDone. Created: ${result.created}, Skipped: ${result.skipped}`)
  } else {
    console.error(`Unknown --table value: "${tableName}". Use "pages" or "uploads".`)
    process.exit(1)
  }
}

main()
  .catch((err) => { console.error("Fatal error:", err); process.exit(1) })
  .finally(() => prisma.$disconnect())
