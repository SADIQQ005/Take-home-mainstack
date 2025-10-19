import { renderHook, act } from "@testing-library/react"
import { useDashboard } from "../use-dashboard"
import type { User, Wallet, Transaction } from "../../types"

// Mock fetch globally
global.fetch = jest.fn()

const mockUser: User = {
  id: "1",
  email: "test@example.com",
  first_name: "John",
  last_name: "Doe",
}

const mockWallet: Wallet = {
  balance: 10000,
  ledger_balance: 12000,
  total_payout: 8000,
  total_revenue: 20000,
  pending_payout: 2000,
}

const mockTransactionsData = [
  {
    payment_reference: "tx1",
    amount: 5000,
    date: "2024-04-01T10:00:00Z",
    status: "successful",
    type: "deposit",
    metadata: {
      product_name: "Psychology of Money",
      name: "Roy Cash",
    },
  },
  {
    payment_reference: "tx2",
    amount: 3000,
    date: "2024-04-05T14:30:00Z",
    status: "pending",
    type: "withdrawal",
    metadata: {
      type: "cash_withdrawal",
    },
  },
  {
    payment_reference: "tx3",
    amount: 2000,
    date: "2024-04-10T09:15:00Z",
    status: "successful",
    type: "deposit",
    metadata: {
      product_name: "Buy me a coffee",
      name: "Jonathan Smart",
    },
  },
]

const mockFormattedTransactions: Transaction[] = [
  {
    id: "tx1",
    amount: 5000,
    date: "2024-04-01T10:00:00Z",
    status: "successful",
    type: "deposit",
    title: "Psychology of Money",
    name: "Roy Cash",
    description: "Roy Cash",
  },
  {
    id: "tx2",
    amount: 3000,
    date: "2024-04-05T14:30:00Z",
    status: "pending",
    type: "withdrawal",
    title: "cash_withdrawal",
    name: "No Name",
    description: "cash_withdrawal",
  },
  {
    id: "tx3",
    amount: 2000,
    date: "2024-04-10T09:15:00Z",
    status: "successful",
    type: "deposit",
    title: "Buy me a coffee",
    name: "Jonathan Smart",
    description: "Jonathan Smart",
  },
]

describe("useDashboard", () => {
  beforeEach(() => {
    jest.clearAllMocks()
    ;(global.fetch as jest.Mock).mockImplementation((url: string) => {
      if (url.includes("/user")) {
        return Promise.resolve({
          ok: true,
          status: 200,
          json: () => Promise.resolve(mockUser),
        })
      }
      if (url.includes("/wallet")) {
        return Promise.resolve({
          ok: true,
          status: 200,
          json: () => Promise.resolve(mockWallet),
        })
      }
      if (url.includes("/transactions")) {
        return Promise.resolve({
          ok: true,
          status: 200,
          json: () => Promise.resolve(mockTransactionsData),
        })
      }
      return Promise.reject(new Error("Unknown endpoint"))
    })
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  it("should initialize with loading state", () => {
    const { result } = renderHook(() => useDashboard())

    expect(result.current.loading).toBe(true)
    expect(result.current.user).toBeNull()
    expect(result.current.wallet).toBeNull()
    expect(result.current.transactions).toEqual([])
  })

  it("should load dashboard data successfully", async () => {
    const { result } = renderHook(() => useDashboard())

    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 100))
    })

    expect(result.current.loading).toBe(false)
    expect(result.current.user).toEqual(mockUser)
    expect(result.current.wallet).toEqual(mockWallet)
    expect(result.current.allTransactions).toHaveLength(3)
    expect(result.current.transactions).toEqual(mockFormattedTransactions)
    expect(result.current.error).toBeNull()
  })

  it("should handle API errors gracefully", async () => {
    ;(global.fetch as jest.Mock).mockImplementationOnce(() =>
      Promise.resolve({
        ok: false,
        status: 500,
        json: () => Promise.resolve({}),
      })
    )

    const { result } = renderHook(() => useDashboard())

    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 100))
    })

    expect(result.current.loading).toBe(false)
    expect(result.current.error).toBeTruthy()
  })

  it("should filter transactions by date range", async () => {
    const { result } = renderHook(() => useDashboard())

    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 100))
    })

    act(() => {
      result.current.applyFilters({
        startDate: "2024-04-02",
        endDate: "2024-04-10",
      })
    })

    expect(result.current.transactions).toHaveLength(2)
    expect(result.current.transactions[0].id).toBe("tx2")
    expect(result.current.transactions[1].id).toBe("tx3")
  })

  it("should filter transactions by transaction type", async () => {
    const { result } = renderHook(() => useDashboard())

    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 100))
    })

    act(() => {
      result.current.applyFilters({
        transactionTypes: ["Withdrawals"],
      })
    })

    expect(result.current.transactions).toHaveLength(1)
    expect(result.current.transactions[0].type).toBe("withdrawal")
  })

  it("should filter transactions by status", async () => {
    const { result } = renderHook(() => useDashboard())

    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 100))
    })

    act(() => {
      result.current.applyFilters({
        status: ["pending"],
      })
    })

    expect(result.current.transactions).toHaveLength(1)
    expect(result.current.transactions[0].status).toBe("pending")
  })

  it("should apply multiple filters simultaneously", async () => {
    const { result } = renderHook(() => useDashboard())

    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 100))
    })

    act(() => {
      result.current.applyFilters({
        startDate: "2024-04-01",
        endDate: "2024-04-10",
        transactionTypes: ["Store Transactions"],
        status: ["successful"],
      })
    })

    expect(result.current.transactions).toHaveLength(2)
    expect(result.current.transactions.every((tx: Transaction) => tx.type === "deposit")).toBe(true)
    expect(result.current.transactions.every((tx: Transaction) => tx.status === "successful")).toBe(true)
  })

  it("should clear filters correctly", async () => {
    const { result } = renderHook(() => useDashboard())

    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 100))
    })

    act(() => {
      result.current.applyFilters({
        status: ["pending"],
      })
    })

    expect(result.current.transactions).toHaveLength(1)

    act(() => {
      result.current.clearFilters()
    })

    expect(result.current.transactions).toHaveLength(3)
    expect(result.current.filterCount).toBe(0)
  })

  it("should count active filters correctly", async () => {
    const { result } = renderHook(() => useDashboard())

    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 100))
    })

    expect(result.current.filterCount).toBe(0)

    act(() => {
      result.current.applyFilters({
        startDate: "2024-04-01",
      })
    })

    expect(result.current.filterCount).toBe(1)

    act(() => {
      result.current.applyFilters({
        startDate: "2024-04-01",
        transactionTypes: ["Withdrawals"],
        status: ["successful"],
      })
    })

    expect(result.current.filterCount).toBe(3)
  })

  it("should handle transactions with missing metadata", async () => {
    const transactionWithoutMetadata = {
      payment_reference: "tx4",
      amount: 1000,
      date: "2024-04-15T12:00:00Z",
      status: "successful",
      type: "deposit",
      metadata: {},
    }

    ;(global.fetch as jest.Mock).mockImplementation((url: string) => {
      if (url.includes("/transactions")) {
        return Promise.resolve({
          ok: true,
          status: 200,
          json: () => Promise.resolve([transactionWithoutMetadata]),
        })
      }
      return Promise.resolve({
        ok: true,
        status: 200,
        json: () => Promise.resolve(url.includes("/user") ? mockUser : mockWallet),
      })
    })

    const { result } = renderHook(() => useDashboard())

    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 100))
    })

    expect(result.current.transactions[0]).toEqual({
      id: "tx4",
      amount: 1000,
      date: "2024-04-15T12:00:00Z",
      status: "successful",
      type: "deposit",
      title: "Untitled Transaction",
      name: "No Name",
      description: "No Description",
    })
  })

  it("should filter by end date inclusively (entire day)", async () => {
    const { result } = renderHook(() => useDashboard())

    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 100))
    })

    act(() => {
      result.current.applyFilters({
        endDate: "2024-04-05",
      })
    })

    // Should include both tx1 (Apr 1) and tx2 (Apr 5)
    expect(result.current.transactions).toHaveLength(2)
    expect(result.current.transactions[0].id).toBe("tx1")
    expect(result.current.transactions[1].id).toBe("tx2")
  })

  it("should map transaction types correctly", async () => {
    const { result } = renderHook(() => useDashboard())

    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 100))
    })
    const typeMappings = [
      { filterType: "Store Transactions", expectedType: "deposit" },
      { filterType: "Get Tipped", expectedType: "deposit" },
      { filterType: "Withdrawals", expectedType: "withdrawal" },
      { filterType: "Chargebacks", expectedType: "deposit" },
      { filterType: "Cashbacks", expectedType: "deposit" },
      { filterType: "Refer & Earn", expectedType: "deposit" },
    ]

    for (const mapping of typeMappings) {
      act(() => {
        result.current.applyFilters({
          transactionTypes: [mapping.filterType],
        })
      })

      if (mapping.expectedType === "withdrawal") {
        expect(result.current.transactions.length).toBeGreaterThan(0)
        expect(result.current.transactions.every((tx: Transaction) => tx.type === mapping.expectedType)).toBe(
          true
        )
      }
    }
  })
})