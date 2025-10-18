// Generic API client with error handling
const API_BASE_URL = "https://fe-task-api.mainstack.io"

interface ApiResponse<T> {
  data?: T
  error?: string
  status: number
}

export async function apiCall<T>(endpoint: string, options?: RequestInit): Promise<ApiResponse<T>> {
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
