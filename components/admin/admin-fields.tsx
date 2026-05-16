"use client"

/**
 * Reusable micro-components for the admin editor forms.
 * Kept small and focused — no external dependencies beyond React.
 */

import { type ChangeEvent, useRef } from "react"

// ---------------------------------------------------------------------------
// Text field
// ---------------------------------------------------------------------------
interface TextFieldProps {
  label: string
  value: string
  onChange: (v: string) => void
  multiline?: boolean
  rows?: number
}

export function AdminTextField({ label, value, onChange, multiline = false, rows = 3 }: TextFieldProps) {
  const baseClass =
    "w-full border border-gray-200 rounded-md px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c0392b]/40 focus:border-[#c0392b] transition resize-none"

  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
        {label}
      </label>
      {multiline ? (
        <textarea
          className={baseClass}
          rows={rows}
          value={value}
          onChange={(e: ChangeEvent<HTMLTextAreaElement>) => onChange(e.target.value)}
        />
      ) : (
        <input
          type="text"
          className={baseClass}
          value={value}
          onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
        />
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Image upload field — previews the current image and allows replacing it
// ---------------------------------------------------------------------------
interface ImageFieldProps {
  label: string
  /** Current image src (path or data URL). */
  src: string
  onChange: (dataUrl: string) => void
}

export function AdminImageField({ label, src, onChange }: ImageFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  function handleFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      if (ev.target?.result) onChange(ev.target.result as string)
    }
    reader.readAsDataURL(file)
  }

  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
        {label}
      </label>
      {/* Preview */}
      {src && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt="preview"
          className="w-full max-h-40 object-contain rounded-md border border-gray-200 bg-gray-50"
        />
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFile}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="self-start text-xs font-medium text-[#c0392b] border border-[#c0392b] rounded-md px-3 py-1.5 hover:bg-[#c0392b]/5 transition-colors"
      >
        Загрузить изображение
      </button>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Section divider
// ---------------------------------------------------------------------------
export function AdminSection({ title }: { title: string }) {
  return (
    <div className="pt-2">
      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100 pb-1">
        {title}
      </p>
    </div>
  )
}
