import { getWallet } from "../wallet.service"
import { jest } from "@jest/globals"

describe("Wallet Service", () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it("should fetch wallet data successfully", async () => {
    const mockWallet = {
      availableBalance: 10000,
      ledgerBalance: 5000,
      totalPayout: 5000,
      totalRevenue: 5000,
      pendingPayout: 5000,
    }
    ;(global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockWallet,
    })

    const result = await getWallet()
    expect(result).toEqual(mockWallet)
  })

  it("should return null on error", async () => {
    ;(global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 500,
    })

    const result = await getWallet()
    expect(result).toBeNull()
  })
})
