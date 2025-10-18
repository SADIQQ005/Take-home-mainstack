"use client"

import { useState, useEffect } from "react"
import type { User, Wallet, Transaction, TransactionFilters } from "../types"

const API_BASE_URL = "https://fe-task-api.mainstack.io"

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

async function getTransactions(filters?: TransactionFilters): Promise<Transaction[]> {
  const params = new URLSearchParams()

  if (filters?.startDate) params.append("startDate", filters.startDate)
  if (filters?.endDate) params.append("endDate", filters.endDate)
  if (filters?.transactionTypes?.length) {
    params.append("types", filters.transactionTypes.join(","))
  }
  if (filters?.status?.length) {
    params.append("status", filters.status.join(","))
  }

  const queryString = params.toString()
  const endpoint = queryString ? `/transactions?${queryString}` : "/transactions"

  const response = await apiCall<Transaction[]>(endpoint)
  return response.data || []
}

export function useDashboard() {
  const [user, setUser] = useState<User | null>(null)
  const [wallet, setWallet] = useState<Wallet | null>(null)
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setLoading(true)
        setError(null)
        const [userData, walletData, transactionsData] = await Promise.all([getUser(), getWallet(), getTransactions()])

        setUser(userData)
        setWallet(walletData)
        setTransactions(transactionsData)
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to load dashboard"
        setError(errorMessage)
      } finally {
        setLoading(false)
      }
    }

    loadDashboardData()
  }, [])

  const applyFilters = async (filters: TransactionFilters) => {
    try {
      setError(null)
      const filtered = await getTransactions(filters)
      setTransactions(filtered)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to filter transactions"
      setError(errorMessage)
    }
  }

  return { user, wallet, transactions, loading, error, applyFilters }
}
