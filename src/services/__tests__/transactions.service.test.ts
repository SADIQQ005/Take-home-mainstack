import { getTransactions } from "../transactions.service"
import { jest } from "@jest/globals"

describe("Transactions Service", () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it("should fetch transactions successfully", async () => {
    const mockTransactions = [
      {
        id: "1",
        title: "Payment",
        description: "Test payment",
        amount: 100,
        date: "2024-01-01",
        status: "successful" as const,
        type: "payment",
      },
    ]
    ;(global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockTransactions,
    })

    const result = await getTransactions()
    expect(result).toEqual(mockTransactions)
  })

  it("should apply filters to request", async () => {
    ;(global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => [],
    })

    await getTransactions({
      startDate: "2024-01-01",
      endDate: "2024-01-31",
      transactionTypes: ["payment"],
    })

    const callUrl = (global.fetch as jest.Mock).mock.calls[0][0]
    expect(callUrl).toContain("startDate=2024-01-01")
    expect(callUrl).toContain("endDate=2024-01-31")
    expect(callUrl).toContain("types=payment")
  })

  it("should return empty array on error", async () => {
    ;(global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 500,
    })

    const result = await getTransactions()
    expect(result).toEqual([])
  })
})
