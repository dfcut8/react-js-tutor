import { addItemToCart } from "../api/cart";
import { displayMoney } from "../utils/money";

type ProductProps = {
  product: {
    id: string;
    name: string;
    image: string;
    rating: {
      stars: number;
      count: number;
    };
    priceCents: number;
  };
  cartItemsRefresh: () => void | Promise<void>;
};

function Product({ product, cartItemsRefresh: refreshCartItems }: ProductProps) {
  const { id, name, image, rating, priceCents } = product;
  return (
    <div className="product-container">
      <div className="product-image-container">
        <img className="product-image" src={image} />
      </div>

      <div className="product-name limit-text-to-2-lines">{name}</div>

      <div className="product-rating-container">
        <img
          className="product-rating-stars"
          src={`images/ratings/rating-${rating.stars * 10}.png`}
        />
        <div className="product-rating-count link-primary">{rating.count}</div>
      </div>

      <div className="product-price">${displayMoney(priceCents)}</div>

      <div className="product-quantity-container">
        <select>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
          <option value="6">6</option>
          <option value="7">7</option>
          <option value="8">8</option>
          <option value="9">9</option>
          <option value="10">10</option>
        </select>
      </div>

      <div className="product-spacer"></div>

      <div className="added-to-cart">
        <img src="images/icons/checkmark.png" />
        Added
      </div>

      <button
        className="add-to-cart-button button-primary"
        data-product-id={id}
        data-testid="add-to-cart-button"
        onClick={async () => {
          await addItemToCart({
            productId: product.id,
            quantity: 1,
          });
          await refreshCartItems();
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default Product;
