"use client"

/**
 * EditableBlock — wraps any page block on the admin route.
 * Shows a highlighted border + "Edit" button on hover.
 * Clicking "Edit" opens a modal drawer containing the block-specific
 * editor form passed as `editor`.
 */

import { useState, type ReactNode } from "react"
import { Pencil, X } from "lucide-react"

interface EditableBlockProps {
  /** Human-readable block name shown in the editor header. */
  label: string
  /** The actual page block rendered beneath the overlay. */
  children: ReactNode
  /** The form/controls the admin uses to edit this block's content. */
  editor: ReactNode
}

export function EditableBlock({ label, children, editor }: EditableBlockProps) {
  const [hovered, setHovered] = useState(false)
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Block wrapper with hover highlight */}
      <div
        className="relative group"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Highlight outline */}
        <div
          className="pointer-events-none absolute inset-0 z-20 transition-all duration-150 rounded"
          style={{
            boxShadow: hovered ? "inset 0 0 0 2px #c0392b" : "inset 0 0 0 0px transparent",
          }}
          aria-hidden
        />

        {/* Edit badge */}
        {hovered && (
          <button
            onClick={() => setOpen(true)}
            className="absolute top-3 right-3 z-30 flex items-center gap-1.5 bg-[#c0392b] text-white text-xs font-semibold px-3 py-1.5 rounded-md shadow-lg hover:bg-[#a93226] transition-colors"
          >
            <Pencil size={12} />
            Редактировать: {label}
          </button>
        )}

        {/* The actual block */}
        {children}
      </div>

      {/* Modal editor */}
      {open && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setOpen(false)}
          />

          {/* Drawer panel */}
          <aside className="relative ml-auto h-full w-full max-w-lg bg-white shadow-2xl flex flex-col overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gray-50 shrink-0">
              <h2 className="font-semibold text-[#1a1a1a] text-base">
                Редактор: <span className="text-[#c0392b]">{label}</span>
              </h2>
              <button
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-md text-gray-500 hover:bg-gray-200 transition-colors"
                aria-label="Закрыть редактор"
              >
                <X size={18} />
              </button>
            </div>

            {/* Editor form (scrollable) */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
              {editor}
            </div>

            {/* Footer note */}
            <div className="px-6 py-3 border-t border-gray-100 bg-gray-50 shrink-0">
              <p className="text-xs text-gray-400">
                Изменения сохраняются автоматически в localStorage и сразу применяются на сайте.
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  )
}
