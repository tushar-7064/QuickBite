import "./OrderCard.css";
import { getFoodImage } from "../../utils/imageHelper";

const OrderCard = ({ order }) => {
  const {
    id,
    food,
    image,
    address,
    time,
    status,
    total,
    paymentMethod,
    paymentId,
  } = order;

  const statusClass = String(status || "Paid")
    .toLowerCase()
    .replace(/\s+/g, "-");

  return (
    <div className="order-card">
      {/* Food Image */}
      <div className="order-image-wrapper">
        <img
          src={getFoodImage(food, image)}
          alt={food || "Ordered food"}
          className="order-image"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/pizza.png";
          }}
        />
      </div>

      {/* Main Order Information */}
      <div className="order-info">
        <div className="order-top">
          <div>
            <h2 className="order-food">
              {food || "Food Order"}
            </h2>

            <p className="order-id">
              Order ID: <strong>#{id}</strong>
            </p>
          </div>

          <div className="order-price">
            ₹{Number(total || 0).toLocaleString("en-IN")}
          </div>
        </div>

        {/* Order Details */}
        <div className="order-details">
          <div className="order-detail">
            <span className="detail-icon">📍</span>
            <span>{address || "Delivery address not available"}</span>
          </div>

          <div className="order-detail">
            <span className="detail-icon">🕒</span>
            <span>{time || "Time not available"}</span>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="order-bottom">
          <span className={`order-status ${statusClass}`}>
            <span className="status-dot"></span>
            {status || "Paid"}
          </span>

          {paymentMethod && (
            <span className="payment-method">
              Payment: {paymentMethod}
            </span>
          )}
        </div>

        {/* Payment ID */}
        {paymentId && (
          <p className="payment-id">
            Payment ID: <span>{paymentId}</span>
          </p>
        )}
      </div>
    </div>
  );
};

export default OrderCard;