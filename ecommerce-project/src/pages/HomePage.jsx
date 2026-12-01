import Header from '../components/Header';
import Product from '../components/Product';
import Products from '../data/products';

import './HomePage.css';

function HomePage() {
  return (
    <>
      <title>E-Commerce Project</title>

      <Header />

      <div className="home-page">
        <div className="products-grid">
          {Products.map(p => {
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