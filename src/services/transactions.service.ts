import { apiCall } from "./api-client"
import type { Transaction, TransactionFilters } from "../types"

export const getTransactions = async (filters?: TransactionFilters): Promise<Transaction[]> => {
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
