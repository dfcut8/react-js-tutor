import client from "./client";

export async function getCartItems() {
  return (await client.get("/cart-items?expand=product")).data;
}

export async function addItemToCart(item: { productId: string; quantity: number }) {
  return (await client.post("/cart-items", item)).data;
}
