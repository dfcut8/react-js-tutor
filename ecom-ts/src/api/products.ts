import client from "./client";

export async function getProducts() {
  return (await client.get("/products")).data;
}

export async function getProductById(productId: string) {
  // potentially cache? but need to read more about client side caching...
  const products = (await client.get("/products")).data;
  return products.find((x: { id: string }) => x.id === productId);
}
