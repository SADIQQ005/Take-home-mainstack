"use client"
import { useState } from "react"
import { Navbar } from "../src/components/layout/navbar"
import { FloatingSidebar } from "../src/components/layout/floating-sidebar"
import { HeroBalance } from "../src/components/dashboard/hero-balance"
import { TransactionsList } from "../src/components/dashboard/transactions-list"
import { FilterModal } from "../src/components/dashboard/filter-modal"
import { useDashboard } from "../src/hooks/use-dashboard"

export default function Dashboard() {
  const { user, wallet, transactions, loading, error, applyFilters } = useDashboard()
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [filterCount, setFilterCount] = useState(0)

  const chartData = [
    { date: "Apr 1", value: 4000 },
    { date: "Apr 5", value: 6000 },
    { date: "Apr 10", value: 5500 },
    { date: "Apr 15", value: 7000 },
    { date: "Apr 20", value: 6500 },
    { date: "Apr 25", value: 8000 },
    { date: "Apr 30", value: 7500 },
  ]

  const handleApplyFilters = (filters: any) => {
    applyFilters(filters)
    let count = 0
    if (filters.startDate || filters.endDate) count++
    if (filters.transactionTypes?.length) count++
    if (filters.status?.length) count++
    setFilterCount(count)
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <FloatingSidebar />

      <main className="pt-20 pl-24 pr-6 pb-6">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">{error}</div>
        )}

        <div className="max-w-7xl">
          <HeroBalance wallet={wallet} loading={loading} chartData={chartData} />
          <div className="mt-12">
            <TransactionsList
              transactions={transactions}
              loading={loading}
              onFilterClick={() => setIsFilterOpen(true)}
              filterCount={filterCount}
            />
          </div>
        </div>
      </main>

      <FilterModal isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} onApply={handleApplyFilters} />
    </div>
  )
}
