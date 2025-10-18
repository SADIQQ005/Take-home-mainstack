import { apiCall } from "./api-client"
import type { User } from "../types"

export const getUser = async (): Promise<User | null> => {
  const response = await apiCall<User>("/user")
  return response.data || null
}
