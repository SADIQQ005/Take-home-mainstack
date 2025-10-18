"use client"
import { useState } from "react"
import { X, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react"
import type { TransactionFilters } from "../../types"

interface FilterModalProps {
  isOpen: boolean
  onClose: () => void
  onApply: (filters: TransactionFilters) => void
}

const transactionTypes = ["Store Transactions", "Get Tipped", "Withdrawals", "Chargebacks", "Cashbacks", "Refer & Earn"]
const statuses = ["Successful", "Pending", "Failed"]

const datePresets = [
  { label: "Today", days: 0 },
  { label: "Last 7 days", days: 7 },
  { label: "This month", days: 30 },
  { label: "Last 3 months", days: 90 },
]

export function FilterModal({ isOpen, onClose, onApply }: FilterModalProps) {
  const [startDate, setStartDate] = useState(new Date("2023-07-17"))
  const [endDate, setEndDate] = useState(new Date("2023-08-17"))
  const [selectedTypes, setSelectedTypes] = useState<string[]>(["Store Transactions"])
  const [selectedStatus, setSelectedStatus] = useState<string[]>(["successful", "pending", "failed"])
  const [showStartDatePicker, setShowStartDatePicker] = useState(false)
  const [showEndDatePicker, setShowEndDatePicker] = useState(false)
  const [pickerMonth, setPickerMonth] = useState(new Date("2023-07-17"))

  const handleTypeToggle = (type: string) => {
    setSelectedTypes((prev) => (prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]))
  }

  const handleStatusToggle = (status: string) => {
    const statusLower = status.toLowerCase()
    setSelectedStatus((prev) =>
      prev.includes(statusLower) ? prev.filter((s) => s !== statusLower) : [...prev, statusLower],
    )
  }

  const handlePreset = (days: number) => {
    const end = new Date()
    const start = new Date()
    start.setDate(start.getDate() - days)
    setStartDate(start)
    setEndDate(end)
  }

  const handleDateSelect = (day: number) => {
    const newDate = new Date(pickerMonth)
    newDate.setDate(day)
    if (showStartDatePicker) {
      setStartDate(newDate)
      setShowStartDatePicker(false)
    } else {
      setEndDate(newDate)
      setShowEndDatePicker(false)
    }
  }

  const handleApply = () => {
    onApply({
      startDate: startDate.toISOString().split("T")[0],
      endDate: endDate.toISOString().split("T")[0],
      transactionTypes: selectedTypes.length > 0 ? selectedTypes : undefined,
      status: selectedStatus.length > 0 ? selectedStatus : undefined,
    })
    onClose()
  }

  const handleClear = () => {
    setStartDate(new Date())
    setEndDate(new Date())
    setSelectedTypes([])
    setSelectedStatus([])
  }

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const formatDateDisplay = (date: Date) => {
    return date.toLocaleDateString("en-US", { day: "2-digit", month: "short", year: "numeric" })
  }

  const monthName = pickerMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" })

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/30 z-40" onClick={onClose} />

      {/* Modal - Centered */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-2xl shadow-xl z-50 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Filter</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
            <X size={24} className="text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Date Presets */}
          <div className="flex gap-2">
            {datePresets.map((preset) => (
              <button
                key={preset.label}
                onClick={() => handlePreset(preset.days)}
                className="px-4 py-2 text-sm font-medium border border-gray-300 rounded-full hover:bg-gray-50 transition-colors text-gray-700"
              >
                {preset.label}
              </button>
            ))}
          </div>

          {/* Date Range */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 mb-3">Date Range</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="relative">
                <button
                  onClick={() => {
                    setShowStartDatePicker(!showStartDatePicker)
                    setShowEndDatePicker(false)
                  }}
                  className={`w-full px-4 py-3 border-2 rounded-lg text-sm text-left bg-white transition-colors flex items-center justify-between ${
                    showStartDatePicker ? "border-black" : "border-gray-200"
                  }`}
                >
                  <span className="text-gray-700">{formatDateDisplay(startDate)}</span>
                  <ChevronDown size={16} className="text-gray-600" />
                </button>
              </div>
              <div className="relative">
                <button
                  onClick={() => {
                    setShowEndDatePicker(!showEndDatePicker)
                    setShowStartDatePicker(false)
                  }}
                  className={`w-full px-4 py-3 border-2 rounded-lg text-sm text-left bg-white transition-colors flex items-center justify-between ${
                    showEndDatePicker ? "border-black" : "border-gray-200"
                  }`}
                >
                  <span className="text-gray-700">{formatDateDisplay(endDate)}</span>
                  <ChevronDown size={16} className="text-gray-600" />
                </button>
              </div>
            </div>

            {(showStartDatePicker || showEndDatePicker) && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-4">
                  <button
                    onClick={() => setPickerMonth(new Date(pickerMonth.getFullYear(), pickerMonth.getMonth() - 1))}
                  >
                    <ChevronLeft size={20} className="text-gray-600" />
                  </button>
                  <span className="text-sm font-medium text-gray-900">{monthName}</span>
                  <button
                    onClick={() => setPickerMonth(new Date(pickerMonth.getFullYear(), pickerMonth.getMonth() + 1))}
                  >
                    <ChevronRight size={20} className="text-gray-600" />
                  </button>
                </div>

                {/* Day headers */}
                <div className="grid grid-cols-7 gap-2 mb-2">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                    <div key={day} className="text-center text-xs font-medium text-gray-600 py-2">
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar days */}
                <div className="grid grid-cols-7 gap-2">
                  {Array.from({ length: getFirstDayOfMonth(pickerMonth) }).map((_, i) => (
                    <div key={`empty-${i}`} />
                  ))}
                  {Array.from({ length: getDaysInMonth(pickerMonth) }).map((_, i) => {
                    const day = i + 1
                    const date = new Date(pickerMonth.getFullYear(), pickerMonth.getMonth(), day)
                    const isSelected =
                      (showStartDatePicker && date.toDateString() === startDate.toDateString()) ||
                      (showEndDatePicker && date.toDateString() === endDate.toDateString())

                    return (
                      <button
                        key={day}
                        onClick={() => handleDateSelect(day)}
                        className={`py-2 text-sm font-medium rounded transition-colors ${
                          isSelected ? "bg-black text-white" : "text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        {day}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Transaction Type */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 mb-3">Transaction Type</h3>
            <div className="relative">
              <button className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-sm text-left bg-white hover:bg-gray-50 transition-colors flex items-center justify-between">
                <span className="text-gray-700 truncate">{selectedTypes.join(", ") || "Select types"}</span>
                <ChevronDown size={16} className="text-gray-600 flex-shrink-0" />
              </button>
            </div>
            <div className="mt-3 space-y-3">
              {transactionTypes.map((type) => (
                <label key={type} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedTypes.includes(type)}
                    onChange={() => handleTypeToggle(type)}
                    className="w-5 h-5 rounded border-gray-300 text-black focus:ring-black"
                  />
                  <span className="text-sm text-gray-700">{type}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Transaction Status */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 mb-3">Transaction Status</h3>
            <div className="relative">
              <button className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-sm text-left bg-white hover:bg-gray-50 transition-colors flex items-center justify-between">
                <span className="text-gray-700">
                  {selectedStatus.map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join(", ") || "Select status"}
                </span>
                <ChevronDown size={16} className="text-gray-600" />
              </button>
            </div>
            <div className="mt-3 space-y-3">
              {statuses.map((status) => (
                <label key={status} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedStatus.includes(status.toLowerCase())}
                    onChange={() => handleStatusToggle(status)}
                    className="w-5 h-5 rounded border-gray-300 text-black focus:ring-black"
                  />
                  <span className="text-sm text-gray-700">{status}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-6 flex gap-3">
          <button
            onClick={handleClear}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-full text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Clear
          </button>
          <button
            onClick={handleApply}
            className="flex-1 px-4 py-3 bg-black text-white rounded-full text-sm font-medium hover:bg-gray-800 transition-colors"
          >
            Apply
          </button>
        </div>
      </div>
    </>
  )
}
