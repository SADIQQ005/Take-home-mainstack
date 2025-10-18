import { formatCurrency, formatDate, formatDateShort, getInitials } from "../format"

describe("Format Utilities", () => {
  describe("formatCurrency", () => {
    it("should format currency correctly", () => {
      expect(formatCurrency(1000)).toBe("$1,000.00")
      expect(formatCurrency(1000.5)).toBe("$1,000.50")
      expect(formatCurrency(0)).toBe("$0.00")
    })
  })

  describe("formatDate", () => {
    it("should format date correctly", () => {
      const result = formatDate("2024-01-15")
      expect(result).toContain("Jan")
      expect(result).toContain("15")
      expect(result).toContain("2024")
    })
  })

  describe("formatDateShort", () => {
    it("should format date short correctly", () => {
      const result = formatDateShort("2024-01-15")
      expect(result).toContain("Jan")
      expect(result).toContain("15")
    })
  })

  describe("getInitials", () => {
    it("should get initials from name", () => {
      expect(getInitials("John Doe")).toBe("JD")
      expect(getInitials("Jane Smith")).toBe("JS")
      expect(getInitials("A")).toBe("A")
    })
  })
})
