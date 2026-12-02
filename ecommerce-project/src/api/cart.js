import client from "./client";

export async function getCartItems() {
  return (await client.get("/cart-items")).data;
}
