
import "./CartItem.css";

import {
  FaTrash,
  FaPlus,
  FaMinus,
  FaUtensils,
} from "react-icons/fa";
import { getFoodImage } from "../../utils/imageHelper";

const CartItem = ({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}) => {
  const quantity = Number(item.quantity) || 1;
  const price = Number(item.price) || 0;
  const itemTotal = price * quantity;

  return (
    <div className="cart-item">

      {/* =====================================
          FOOD IMAGE
      ===================================== */}

      <div className="cart-image">
        <img
          src={getFoodImage(item.name, item.image)}
          alt={item.name || "Food item"}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/pizza.png";
          }}
        />
      </div>

      {/* =====================================
          FOOD DETAILS
      ===================================== */}

      <div className="cart-details">

        <h3>
          {item.name || "Food Item"}
        </h3>

        <p className="cart-category">
          {item.category ||
            item.cuisine ||
            "Delicious Food"}
        </p>

        {item.description && (
          <p className="cart-description">
            {item.description}
          </p>
        )}

        <div className="cart-price">
          ₹{price.toFixed(2)}
          <span> / item</span>
        </div>

      </div>

      {/* =====================================
          QUANTITY CONTROL
      ===================================== */}

      <div className="cart-quantity">

        <button
          type="button"
          className="quantity-btn"
          onClick={() => onDecrease(item.id)}
          disabled={quantity <= 1}
          aria-label={`Decrease quantity of ${item.name}`}
        >
          <FaMinus />
        </button>

        <span className="quantity-number">
          {quantity}
        </span>

        <button
          type="button"
          className="quantity-btn"
          onClick={() => onIncrease(item.id)}
          aria-label={`Increase quantity of ${item.name}`}
        >
          <FaPlus />
        </button>

      </div>

      {/* =====================================
          ITEM TOTAL
      ===================================== */}

      <div className="cart-total">

        <span className="cart-total-label">
          Total
        </span>

        <strong>
          ₹{itemTotal.toFixed(2)}
        </strong>

      </div>

      {/* =====================================
          REMOVE
      ===================================== */}

      <button
        type="button"
        className="remove-btn"
        onClick={() => onRemove(item.id)}
        aria-label={`Remove ${item.name} from cart`}
        title="Remove item"
      >
        <FaTrash />
      </button>

    </div>
  );
};

export default CartItem;

