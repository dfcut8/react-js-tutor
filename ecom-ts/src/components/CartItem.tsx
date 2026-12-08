import dayjs from "dayjs";
import DeliveryOption, { type DeliveryOptionData } from "./DeliveryOption";

export type CartItemData = {
  deliveryOptionId: string;
  product: {
    id: string;
    image: string;
    name: string;
    priceCents: number;
  };
  quantity: number;
};

type CartItemProps = {
  item: CartItemData;
  deliveryOptions: DeliveryOptionData[];
};

function CartItem({ item, deliveryOptions }: CartItemProps) {
  const now = dayjs();
  return (
    <div className="cart-item-container">
      <div className="delivery-date">Delivery date: Tuesday, June 21</div>

      <div className="cart-item-details-grid">
        <img className="product-image" src={item.product.image} />

        <div className="cart-item-details">
          <div className="product-name">{item.product.name}</div>
          <div className="product-price">{item.product.priceCents}</div>
          <div className="product-quantity">
            <span>
              Quantity: <span className="quantity-label">{item.quantity}</span>
            </span>
            <span className="update-quantity-link link-primary">Update</span>
            <span className="delete-quantity-link link-primary">Delete</span>
          </div>
        </div>

        <div className="delivery-options">
          <div className="delivery-options-title">Choose a delivery option:</div>
          {deliveryOptions.map((delop) => {
            return <DeliveryOption key={delop.id} delop={delop} now={now} item={item} />;
          })}
        </div>
      </div>
    </div>
  );
}

export default CartItem;
