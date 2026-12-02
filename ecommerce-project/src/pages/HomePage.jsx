import { useEffect, useState } from "react";
import Header from "../components/Header";
import Product from "../components/Product";

import { getCartItems } from "../api/cart";
import { getProducts } from "../api/products";
import "./HomePage.css";

function HomePage() {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    (async () => {
      setProducts(await getProducts());
      console.log("HomePage: successfully loaded products");
      setCartItems(await getCartItems());
      console.log("HomePage: successfully loaded cart items");
    })().catch(console.error);
  }, []);
  return (
    <>
      <title>E-Commerce Project</title>

      <Header cartItems={cartItems} />

      <div className="home-page">
        <div className="products-grid">
          {products.map((p) => {
            return <Product key={p.id} product={p} />;
          })}
        </div>
      </div>
    </>
  );
}

export default HomePage;
