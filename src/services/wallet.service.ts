import { apiCall } from "./api-client"
import type { Wallet } from "../types"

export const getWallet = async (): Promise<Wallet | null> => {
  const response = await apiCall<Wallet>("/wallet")
  return response.data || null
}
