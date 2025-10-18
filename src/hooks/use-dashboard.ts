"use client"

import { useState, useEffect, useMemo } from "react"
import type { User, Wallet, Transaction, TransactionFilters } from "../types"

const API_BASE_URL = "/api/proxy"

async function apiCall<T>(endpoint: string, options?: RequestInit) {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
      ...options,
    })

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`)
    }

    const data = await response.json()
    return { data, status: response.status }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error"
    return { error: errorMessage, status: 500 }
  }
}

async function getUser(): Promise<User | null> {
  const response = await apiCall<User>("/user")
  return response.data || null
}

async function getWallet(): Promise<Wallet | null> {
  const response = await apiCall<Wallet>("/wallet")
  return response.data || null
}

async function getTransactions(): Promise<Transaction[]> {
  const response = await apiCall<any[]>("/transactions")
  const data = response.data || []

  const formatted: Transaction[] = data.map((item: any) => ({
    id: item.payment_reference,
    amount: item.amount,
    date: item.date,
    status: item.status,
    type: item.type,
    title: item.metadata?.product_name || item.metadata?.type || "Untitled Transaction",
    name: item.metadata?.name || "No Name",
    description: item.metadata?.name || item.metadata?.type || "No Description",
  }))

  return formatted
}

const typeMapping: Record<string, string> = {
  "Store Transactions": "deposit",
  "Get Tipped": "deposit",
  "Withdrawals": "withdrawal",
  "Chargebacks": "deposit",
  "Cashbacks": "deposit",
  "Refer & Earn": "deposit",
}

function filterTransactions(transactions: Transaction[], filters: TransactionFilters): Transaction[] {
  return transactions.filter((tx) => {
    if (filters.startDate) {
      const txDate = new Date(tx.date)
      const startDate = new Date(filters.startDate)
      if (txDate < startDate) return false
    }

    if (filters.endDate) {
      const txDate = new Date(tx.date)
      const endDate = new Date(filters.endDate)
      endDate.setHours(23, 59, 59, 999)
      if (txDate > endDate) return false
    }

    if (filters.transactionTypes && filters.transactionTypes.length > 0) {
      const mappedTypes = filters.transactionTypes.map((t) => typeMapping[t] || t)
      if (!mappedTypes.includes(tx.type)) return false
    }

    if (filters.status && filters.status.length > 0) {
      if (!filters.status.includes(tx.status.toLowerCase())) return false
    }

    return true
  })
}

export function useDashboard() {
  const [user, setUser] = useState<User | null>(null)
  const [wallet, setWallet] = useState<Wallet | null>(null)
  const [allTransactions, setAllTransactions] = useState<Transaction[]>([])
  const [filters, setFilters] = useState<TransactionFilters>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const transactions = useMemo(() => {
    return filterTransactions(allTransactions, filters)
  }, [allTransactions, filters])

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setLoading(true)
        setError(null)
        const [userData, walletData, transactionsData] = await Promise.all([
          getUser(),
          getWallet(),
          getTransactions(),
        ])

        setUser(userData)
        setWallet(walletData)
        setAllTransactions(transactionsData)
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to load dashboard"
        setError(errorMessage)
      } finally {
        setLoading(false)
      }
    }

    loadDashboardData()
  }, [])

  const applyFilters = (newFilters: TransactionFilters) => {
    setFilters(newFilters)
  }

  const clearFilters = () => {
    setFilters({})
  }

  // Count active filters
  const filterCount = useMemo(() => {
    let count = 0
    if (filters.startDate || filters.endDate) count++
    if (filters.transactionTypes && filters.transactionTypes.length > 0) count++
    if (filters.status && filters.status.length > 0) count++
    return count
  }, [filters])

  return {
    user,
    wallet,
    transactions,
    allTransactions,
    filters,
    loading,
    error,
    applyFilters,
    clearFilters,
    filterCount,
  }
}