import { expect, it } from "vitest";
import { displayMoney } from "./money";

it("formats 1999 cents as 19.99", () => {
  expect(displayMoney(1999)).toBe("19.99");
});
