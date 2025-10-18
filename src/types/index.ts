// API Response Types
export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  initials?: string
}

export interface Wallet {
  availableBalance: number
  ledgerBalance: number
  totalPayout: number
  totalRevenue: number
  pendingPayout: number
}

export interface Transaction {
  id: string
  title: string
  description: string
  amount: number
  date: string
  status: "successful" | "pending" | "failed"
  type: string
  icon?: string
}

export interface TransactionFilters {
  startDate?: string
  endDate?: string
  transactionTypes?: string[]
  status?: string[]
}

export interface ChartDataPoint {
  date: string
  value: number
}
