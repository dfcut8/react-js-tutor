import type { Dayjs } from "dayjs";
import { displayMoney } from "../utils/money";
import type { CartItemData } from "./CartItem";

export interface DeliveryOptionData {
  id: string;
  deliveryDays: number;
  priceCents: number;
}

interface DeliveryOptionProps {
  delop: DeliveryOptionData;
  now: Dayjs;
  item: CartItemData;
}

function DeliveryOption({ delop, now, item }: DeliveryOptionProps) {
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
