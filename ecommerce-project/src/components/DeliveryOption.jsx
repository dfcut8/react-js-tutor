import { displayMoney } from "../utils/money";

function DeliveryOption({ delop, now, item }) {
  return (
    <div className="delivery-option">
      <input
        type="radio"
        defaultChecked={delop.id === item.deliveryOptionId}
        className="delivery-option-input"
        name={`delivery-option-${item.product.id}`}
      />
      <div>
        <div className="delivery-option-date">
          {" "}
          {now.add(delop.deliveryDays, "days").format("dddd, MMMM DD")}
        </div>
        <div className="delivery-option-price">
          Shipping: {delop.priceCents === 0 ? "FREE" : `$${displayMoney(delop.priceCents)}`}
        </div>
      </div>
    </div>
  );
}

export default DeliveryOption;
