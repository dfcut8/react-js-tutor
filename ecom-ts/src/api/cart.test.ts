import { describe, expect, it, vi } from "vitest";
import { addItemToCart, getCartItems } from "./cart";
import client from "./client";

vi.mock("axios", () => ({
  default: {
    create: vi.fn(() => ({
      get: vi.fn(),
      post: vi.fn(),
    })),
  },
}));

vi.mock("axios-retry", () => ({
  default: vi.fn(),
}));

describe("Cart API", () => {
  it("gets cart items", async () => {
    const items = [{ productId: "123", quantity: 2 }];

    client.get.mockResolvedValue({ data: items });

    const result = await getCartItems();

    expect(client.get).toHaveBeenCalledWith("/cart-items?expand=product");

    expect(result).toEqual(items);
  });

  it("adds item to cart", async () => {
    const item = {
      productId: "123",
      quantity: 1,
    };

    client.post.mockResolvedValue({ data: item });

    const result = await addItemToCart(item);

    expect(client.post).toHaveBeenCalledWith("/cart-items", item);

    expect(result).toEqual(item);
  });
});
