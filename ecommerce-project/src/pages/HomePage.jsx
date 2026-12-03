import { useEffect, useState } from "react";
import Header from "../components/Header";
import Product from "../components/Product";

import { getProducts } from "../api/products";
import "./HomePage.css";

function HomePage({ cartItems, refreshCartItems }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    (async () => {
      setProducts(await getProducts());
      console.log("HomePage: successfully loaded products");
    })().catch(console.error);
  }, []);
  return (
    <>
      <title>E-Commerce Project</title>

      <Header cartItems={cartItems} />

      <div className="home-page">
        <div className="products-grid">
          {products.map((p) => {
            return <Product key={p.id} product={p} refreshCartItems={refreshCartItems} />;
          })}
        </div>
      </div>
    </>
  );
}

export default HomePage;
