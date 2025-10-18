"use client"
import { formatCurrency, formatDate } from "../../utils/format"
import { ChevronDown, Download } from "lucide-react"
import type { Transaction } from "../../types"

interface TransactionsListProps {
  transactions: Transaction[]
  loading?: boolean
  onFilterClick?: () => void
  filterCount?: number
}

export function TransactionsList({ transactions, loading, onFilterClick, filterCount = 0 }: TransactionsListProps) {
  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-16 bg-gray-100 rounded animate-pulse" />
        ))}
      </div>
    )
  }

  const transactionCount = transactions.length
  const timeframe = transactionCount > 0 ? "Your transactions for All Time" : "Your transactions for All Time"

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-gray-900">{transactionCount} Transactions</h3>
          <p className="text-sm text-gray-600">{timeframe}</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={onFilterClick}
            className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-700 hover:bg-gray-200 transition-colors flex items-center gap-2"
          >
            {filterCount > 0 && (
              <span className="w-5 h-5 bg-black text-white rounded-full flex items-center justify-center text-xs font-bold">
                {filterCount}
              </span>
            )}
            Filter
            <ChevronDown size={16} />
          </button>
          <button className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-700 hover:bg-gray-200 transition-colors flex items-center gap-2">
            Export list
            <Download size={16} />
          </button>
        </div>
      </div>

      {transactions.length === 0 ? (
        <div className="text-center py-16">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-gray-400"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
            </div>
          </div>
          <h4 className="text-xl font-bold text-gray-900 mb-2">No matching transaction found</h4>
          <p className="text-sm text-gray-600 mb-2">for the selected filter</p>
          <p className="text-sm text-gray-600 mb-6">Change your filters to see more results, or add a new product.</p>
          <button className="px-6 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
            Clear Filter
          </button>
        </div>
      ) : (
        <div className="space-y-0">
          {transactions.map((tx, idx) => (
            <div
              key={tx.id}
              className={`flex items-center justify-between p-4 hover:bg-gray-50 transition-colors ${
                idx !== transactions.length - 1 ? "border-b border-gray-100" : ""
              }`}
            >
              <div className="flex items-center gap-4 flex-1">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-semibold flex-shrink-0 ${
                    tx.status === "successful"
                      ? "bg-green-100 text-green-600"
                      : tx.status === "pending"
                        ? "bg-red-100 text-red-600"
                        : "bg-red-100 text-red-600"
                  }`}
                >
                  {tx.status === "successful" ? (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="17 17 7 7" />
                    </svg>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 truncate">{tx.title}</p>
                  <p className="text-sm text-gray-600 truncate">{tx.description}</p>
                </div>
              </div>
              <div className="text-right flex-shrink-0 ml-4">
                <p className="font-bold text-gray-900">{formatCurrency(tx.amount)}</p>
                <p className="text-sm text-gray-600">{formatDate(tx.date)}</p>
                {tx.status && (
                  <p
                    className={`text-xs font-medium mt-1 ${
                      tx.status === "successful" ? "text-green-600" : "text-yellow-600"
                    }`}
                  >
                    {tx.status.charAt(0).toUpperCase() + tx.status.slice(1)}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
