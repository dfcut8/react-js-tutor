import { render, screen } from "@testing-library/react";
import { describe, it, vi } from "vitest";
import Product from "./Product";

// vi.mock("axios");
// vi.mock("axios-retry");

describe("Product", () => {
  const product = {
    id: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
    image: "images/products/intermediate-composite-basketball.jpg",
    name: "Intermediate Size Basketball",
    rating: {
      stars: 4,
      count: 127,
    },
    priceCents: 2095,
    keywords: ["sports", "basketballs"],
  };

  const cartItemsRefresh = vi.fn();

  it("displays the product details correctly", () => {
    render(<Product product={product} cartItemsRefresh={cartItemsRefresh} />);
    expect(screen.getByText("Intermediate Size Basketball")).toBeInTheDocument();
  });

  // it("adds product to cart", async () => {
  //   render(<Product product={product} cartItemsRefresh={cartItemsRefresh} />);
  //   const user = userEvent.setup();
  //   const addButton = screen.getByTestId("add-to-cart-button");
  //   await user.click(addButton);
  //   expect(axios.post).toHaveBeenCalled();
  // });
});
