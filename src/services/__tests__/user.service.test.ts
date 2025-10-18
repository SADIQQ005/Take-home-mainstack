import { getUser } from "../user.service"
import { jest } from "@jest/globals"

describe("User Service", () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it("should fetch user data successfully", async () => {
    const mockUser = {
      id: "1",
      name: "John Doe",
      email: "john@example.com",
      initials: "JD",
    }
    ;(global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockUser,
    })

    const result = await getUser()
    expect(result).toEqual(mockUser)
    expect(global.fetch).toHaveBeenCalledWith("https://fe-task-api.mainstack.io/user", expect.any(Object))
  })

  it("should return null on error", async () => {
    ;(global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 500,
    })

    const result = await getUser()
    expect(result).toBeNull()
  })
})
