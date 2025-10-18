"use client"
import { Settings, Folder } from "lucide-react"

export function FloatingSidebar() {
  return (
    <div className="fixed left-6 top-1/2 -translate-y-1/2 z-30">
      <div className="bg-white rounded-full shadow-lg border border-gray-200 p-2 flex flex-col gap-3">
        <button
          className="w-10 h-10 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
          title="Settings"
          aria-label="Settings"
        >
          <Settings size={18} />
        </button>
        <button
          className="w-10 h-10 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
          title="Folder"
          aria-label="Folder"
        >
          <Folder size={18} />
        </button>
        <button
          className="w-10 h-10 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
          title="Folder"
          aria-label="Folder"
        >
          <Folder size={18} />
        </button>
        <button
          className="w-10 h-10 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
          title="Folder"
          aria-label="Folder"
        >
          <Folder size={18} />
        </button>
      </div>
    </div>
  )
}
