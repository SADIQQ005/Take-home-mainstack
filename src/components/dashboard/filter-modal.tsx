"use client";
import { useState, useEffect } from "react";
import { X, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

interface TransactionFilters {
  startDate?: string;
  endDate?: string;
  transactionTypes?: string[];
  status?: string[];
}

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (filters: TransactionFilters) => void;
  onClear: () => void;
  currentFilters?: TransactionFilters;
}

const transactionTypes = [
  "Store Transactions",
  "Get Tipped",
  "Withdrawals",
  "Chargebacks",
  "Cashbacks",
  "Refer & Earn",
];
const statuses = ["Successful", "Pending", "Failed"];

const datePresets = [
  { label: "Today", days: 0 },
  { label: "Last 7 days", days: 7 },
  { label: "This month", days: 30 },
  { label: "Last 3 months", days: 90 },
];

export default function FilterModal({
  isOpen,
  onClose,
  onApply,
  onClear,
  currentFilters,
}: FilterModalProps) {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [selectedTypes, setSelectedTypes] =
    useState<string[]>(transactionTypes);
  const [selectedStatus, setSelectedStatus] = useState<string[]>([
    "successful",
    "pending",
    "failed",
  ]);
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);
  const [showTypeDropdown, setShowTypeDropdown] = useState(false);
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [startPickerMonth, setStartPickerMonth] = useState(new Date());
  const [endPickerMonth, setEndPickerMonth] = useState(new Date());

  useEffect(() => {
    if (isOpen && currentFilters) {
      setStartDate(
        currentFilters.startDate ? new Date(currentFilters.startDate) : null
      );
      setEndDate(
        currentFilters.endDate ? new Date(currentFilters.endDate) : null
      );
      setSelectedTypes(currentFilters.transactionTypes || []);
      setSelectedStatus(currentFilters.status || []);

      if (currentFilters.startDate) {
        setStartPickerMonth(new Date(currentFilters.startDate));
      }
      if (currentFilters.endDate) {
        setEndPickerMonth(new Date(currentFilters.endDate));
      }
    }
  }, [isOpen, currentFilters]);

  const handleTypeToggle = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const handleStatusToggle = (status: string) => {
    const statusLower = status.toLowerCase();
    setSelectedStatus((prev) =>
      prev.includes(statusLower)
        ? prev.filter((s) => s !== statusLower)
        : [...prev, statusLower]
    );
  };

  const handlePreset = (days: number) => {
    const end = new Date();
    const start = new Date();
    if (days > 0) {
      start.setDate(start.getDate() - days);
    }
    setStartDate(start);
    setEndDate(end);
    setStartPickerMonth(start);
    setEndPickerMonth(end);
  };

  const handleDateSelect = (day: number, isStart: boolean) => {
    const month = isStart ? startPickerMonth : endPickerMonth;
    const newDate = new Date(month.getFullYear(), month.getMonth(), day);

    if (isStart) {
      setStartDate(newDate);
      setShowStartDatePicker(false);
    } else {
      setEndDate(newDate);
      setShowEndDatePicker(false);
    }
  };

  const handleApply = () => {
    onApply({
      startDate: startDate ? startDate.toISOString().split("T")[0] : undefined,
      endDate: endDate ? endDate.toISOString().split("T")[0] : undefined,
      transactionTypes: selectedTypes.length > 0 ? selectedTypes : undefined,
      status: selectedStatus.length > 0 ? selectedStatus : undefined,
    });
    onClose();
  };

  const handleClearLocal = () => {
    setStartDate(null);
    setEndDate(null);
    setSelectedTypes([]);
    setSelectedStatus([]);
    setStartPickerMonth(new Date());
    setEndPickerMonth(new Date());
    onClear();
    onClose();
  };

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    const day = new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    return day === 0 ? 6 : day - 1;
  };

  const formatDateDisplay = (date: Date | null) => {
    if (!date) return "Select date";
    return date.toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const renderCalendar = (
    pickerMonth: Date,
    setPickerMonth: (date: Date) => void,
    selectedDate: Date | null,
    isStart: boolean
  ) => {
    const monthName = pickerMonth.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });

    return (
      <div className="absolute top-full left-0 right-0 mt-2 p-4 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() =>
              setPickerMonth(
                new Date(pickerMonth.getFullYear(), pickerMonth.getMonth() - 1)
              )
            }
            className="p-1 hover:bg-gray-100 rounded"
          >
            <ChevronLeft size={20} className="text-gray-600" />
          </button>
          <span className="text-sm font-semibold text-gray-900">
            {monthName}
          </span>
          <button
            onClick={() =>
              setPickerMonth(
                new Date(pickerMonth.getFullYear(), pickerMonth.getMonth() + 1)
              )
            }
            className="p-1 hover:bg-gray-100 rounded"
          >
            <ChevronRight size={20} className="text-gray-600" />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1 mb-2">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
            <div
              key={day}
              className="text-center text-xs font-medium text-gray-500 py-1"
            >
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: getFirstDayOfMonth(pickerMonth) }).map(
            (_, i) => (
              <div key={`empty-${i}`} />
            )
          )}
          {Array.from({ length: getDaysInMonth(pickerMonth) }).map((_, i) => {
            const day = i + 1;
            const date = new Date(
              pickerMonth.getFullYear(),
              pickerMonth.getMonth(),
              day
            );
            const isSelected =
              selectedDate &&
              date.toDateString() === selectedDate.toDateString();

            return (
              <button
                key={day}
                onClick={() => handleDateSelect(day, isStart)}
                className={`h-9 text-sm font-medium rounded-lg transition-colors ${
                  isSelected
                    ? "bg-black text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/30 z-40" onClick={onClose} />

      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-2xl shadow-xl z-50 flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">Filter</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={24} className="text-gray-500" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="flex gap-2 flex-wrap">
            {datePresets.map((preset) => (
              <button
                key={preset.label}
                onClick={() => handlePreset(preset.days)}
                className="px-4 py-2 text-sm font-medium border border-gray-200 rounded-full hover:bg-gray-50 transition-colors text-gray-700"
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="relative">
            <h3 className="text-sm font-bold text-gray-900 mb-3">Date Range</h3>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => {
                  setShowStartDatePicker(!showStartDatePicker);
                  setShowEndDatePicker(false);
                  if (startDate) setStartPickerMonth(startDate);
                }}
                className={`w-full px-4 py-3 border rounded-lg text-sm text-left bg-white transition-all flex items-center justify-between ${
                  showStartDatePicker ? "border-black" : "border-gray-200"
                }`}
              >
                <span className={startDate ? "text-gray-900" : "text-gray-400"}>
                  {formatDateDisplay(startDate)}
                </span>
                <ChevronDown
                  size={16}
                  className={`text-gray-600 transition-transform ${
                    showStartDatePicker ? "rotate-180" : ""
                  }`}
                />
              </button>

              <button
                onClick={() => {
                  setShowEndDatePicker(!showEndDatePicker);
                  setShowStartDatePicker(false);
                  if (endDate) setEndPickerMonth(endDate);
                }}
                className={`w-full px-4 py-3 border rounded-lg text-sm text-left bg-white transition-all flex items-center justify-between ${
                  showEndDatePicker ? "border-black" : "border-gray-200"
                }`}
              >
                <span className={endDate ? "text-gray-900" : "text-gray-400"}>
                  {formatDateDisplay(endDate)}
                </span>
                <ChevronDown
                  size={16}
                  className={`text-gray-600 transition-transform ${
                    showEndDatePicker ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>

            {showStartDatePicker &&
              renderCalendar(
                startPickerMonth,
                setStartPickerMonth,
                startDate,
                true
              )}
            {showEndDatePicker &&
              renderCalendar(endPickerMonth, setEndPickerMonth, endDate, false)}
          </div>

          <div className="relative">
            <h3 className="text-sm font-bold text-gray-900 mb-3">
              Transaction Type
            </h3>
            <button
              onClick={() => setShowTypeDropdown(!showTypeDropdown)}
              className={`w-full px-4 py-3 border rounded-lg text-sm text-left bg-white hover:bg-gray-50 transition-all flex items-center justify-between ${
                showTypeDropdown ? "border-black" : "border-gray-200"
              }`}
            >
              <span
                className={`truncate ${
                  selectedTypes.length > 0 ? "text-gray-900" : "text-gray-400"
                }`}
              >
                {selectedTypes.length > 0
                  ? selectedTypes.join(", ")
                  : "Select types"}
              </span>
              <ChevronDown
                size={16}
                className={`text-gray-600 flex-shrink-0 transition-transform ${
                  showTypeDropdown ? "rotate-180" : ""
                }`}
              />
            </button>

            {showTypeDropdown && (
              <div className="absolute left-0 right-0 top-full mt-2 space-y-3 p-4 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                {transactionTypes.map((type) => (
                  <label
                    key={type}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      checked={selectedTypes.includes(type)}
                      onChange={() => handleTypeToggle(type)}
                      className="w-5 h-5 accent-black rounded border-gray-300 text-gray-600 focus:ring-gray-500 focus:ring-offset-0"
                    />
                    <span className="text-sm text-gray-900 group-hover:text-black">
                      {type}
                    </span>
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <h3 className="text-sm font-bold text-gray-900 mb-3">
              Transaction Status
            </h3>
            <button
              onClick={() => setShowStatusDropdown(!showStatusDropdown)}
              className={`w-full px-4 py-3 border rounded-lg text-sm text-left bg-white hover:bg-gray-50 transition-all flex items-center justify-between ${
                showStatusDropdown ? "border-black" : "border-gray-200"
              }`}
            >
              <span
                className={
                  selectedStatus.length > 0 ? "text-gray-900" : "text-gray-400"
                }
              >
                {selectedStatus.length > 0
                  ? selectedStatus
                      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
                      .join(", ")
                  : "Select status"}
              </span>
              <ChevronDown
                size={16}
                className={`text-gray-600 transition-transform ${
                  showStatusDropdown ? "rotate-180" : ""
                }`}
              />
            </button>

            {showStatusDropdown && (
              <div className="absolute left-0 right-0 top-full mt-2 space-y-3 p-4 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                {statuses.map((status) => (
                  <label
                    key={status}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      checked={selectedStatus.includes(status.toLowerCase())}
                      onChange={() => handleStatusToggle(status)}
                      className="w-5 h-5 rounded border-gray-300 accent-black focus:ring-0 focus:ring-offset-0"
                    />
                    <span className="text-sm text-gray-900 group-hover:text-black">
                      {status}
                    </span>
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-gray-100 p-6 flex gap-3">
          <button
            onClick={handleClearLocal}
            className="flex-1 px-6 py-3 border border-gray-300 rounded-full text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Clear
          </button>
          <button
            onClick={handleApply}
            className="flex-1 px-6 py-3 bg-black text-white rounded-full text-sm font-semibold hover:bg-gray-800 transition-colors"
          >
            Apply
          </button>
        </div>
      </div>
    </>
  );
}
