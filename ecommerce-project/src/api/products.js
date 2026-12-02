import client from "./client";

export async function getProducts() {
  return (await client.get("/products")).data;
}
