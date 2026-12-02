import { useEffect, useState } from 'react';
import Header from '../components/Header';
import Product from '../components/Product';

import { getProducts } from '../api/products';
import './HomePage.css';

function HomePage() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    // async function loadProducts() {
    //   setProducts(await getProducts());
    // }
    // loadProducts();
    (async () => setProducts(await getProducts()))();
  }, []);
  return (
    <>
      <title>E-Commerce Project</title>

      <Header />

      <div className="home-page">
        <div className="products-grid">
          {products.map(p => {
            return <Product
              key={p.id}
              name={p.name}
              image={p.image}
              rating={p.rating}
              priceCents={p.priceCents}
            />;
          })}
        </div>
      </div>
    </>
  )
}
export default HomePage
