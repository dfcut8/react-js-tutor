export async function getProducts() {
  const productsUrl = "http://localhost:3000/api/products";
  let products = [];
  try {
    const response = await fetch(productsUrl);
    if (!response.ok) {
      console.log(
        `failed to get products from backend. url=${productsUrl}, status=${response.status}`,
      );
      return products;
    }
    products = await response.json();
  } catch {
    console.log(
      `unexpected error happened during fetching products from backend. url=${productsUrl}`,
    );
  }
  console.log("products successfully loaded from backend.");
  return products;
}
