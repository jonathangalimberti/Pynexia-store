import { describe, expect, it } from "vitest";
import { isExpirationDateValid } from "./paymentValidation.js";

describe("isExpirationDateValid", () => {
  const currentDate = new Date(2026, 5, 15);

  it("accepts an expiration date in a future year", () => {
    expect(isExpirationDateValid("01/27", currentDate)).toBe(true);
  });

  it("accepts the current month because the card remains valid through month end", () => {
    expect(isExpirationDateValid("06/26", currentDate)).toBe(true);
  });

  it("rejects a date from an earlier month or year", () => {
    expect(isExpirationDateValid("05/26", currentDate)).toBe(false);
    expect(isExpirationDateValid("12/25", currentDate)).toBe(false);
  });

  it("rejects malformed dates and invalid months", () => {
    expect(isExpirationDateValid("6/27", currentDate)).toBe(false);
    expect(isExpirationDateValid("00/27", currentDate)).toBe(false);
    expect(isExpirationDateValid("13/27", currentDate)).toBe(false);
  });
});
