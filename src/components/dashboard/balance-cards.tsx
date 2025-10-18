"use client"
import { formatCurrency } from "../../utils/format"
import { Info } from "lucide-react"
import type { Wallet } from "../../types"

interface BalanceCardsProps {
  wallet: Wallet | null
  loading?: boolean
}

export function BalanceCards({ wallet, loading }: BalanceCardsProps) {
  const cards = [
    { label: "Ledger Balance", value: wallet?.ledgerBalance || 0 },
    { label: "Total Payout", value: wallet?.totalPayout || 0 },
    { label: "Total Revenue", value: wallet?.totalRevenue || 0 },
    { label: "Pending Payout", value: wallet?.pendingPayout || 0 },
  ]

  return (
    <div className="space-y-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="bg-white rounded-lg p-4 flex items-start justify-between shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
        >
          <div className="flex-1">
            <p className="text-xs text-gray-600 mb-1 font-medium">{card.label}</p>
            <p className="text-xl font-bold text-gray-900">{loading ? "..." : formatCurrency(card.value)}</p>
          </div>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0 -mt-1">
            <Info size={18} className="text-gray-400" />
          </button>
        </div>
      ))}
    </div>
  )
}
