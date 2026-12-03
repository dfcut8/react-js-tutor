import { describe, expect, it } from "vitest";
import { displayMoney } from "./money";

describe("displayMoney", () => {
  it("formats 1999 cents as 19.99", () => {
    expect(displayMoney(1999)).toBe("19.99");
  });

  it("displays two points", () => {
    expect(displayMoney(1090)).toBe("10.90");
  });

  it("rounds to two points", () => {
    expect(displayMoney(10900)).toBe("109.00");
  });
});
