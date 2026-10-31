import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaShoppingBag,
  FaCheckCircle,
  FaClock,
  FaMotorcycle,
  FaTimesCircle,
  FaMapMarkerAlt,
  FaRedo,
  FaArrowLeft,
  FaStore,
  FaReceipt,
  FaUtensils,
} from "react-icons/fa";
import "./Orders.css";
import { getFoodImage } from "../../utils/imageHelper";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

function Orders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = useCallback(async () => {
    const token =
      localStorage.getItem("token") ||
      localStorage.getItem("quickbite_token");

    if (!token) {
      setError("Please log in to view your orders.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/api/orders/my-orders`, {
        method: "GET",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.message ||
            data.error ||
            `Failed to fetch orders (${response.status})`
        );
      }

      if (Array.isArray(data)) {
        setOrders(data);
      } else if (Array.isArray(data.orders)) {
        setOrders(data.orders);
      } else {
        setOrders([]);
      }
    } catch (err) {
      console.error("Fetch orders error:", err);
      setError(err.message || "Unable to load your orders.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const formatPrice = (amount) =>
    `â‚¹${Number(amount || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusClass = (status) =>
    String(status || "New")
      .toLowerCase()
      .replace(/\s+/g, "-");

  const getStatusIcon = (status) => {
    const s = String(status || "").toLowerCase();
    if (s.includes("deliver") || s.includes("complete")) {
      return <FaCheckCircle />;
    }
    if (s.includes("out") || s.includes("ship")) {
      return <FaMotorcycle />;
    }
    if (s.includes("cancel") || s.includes("fail") || s.includes("reject")) {
      return <FaTimesCircle />;
    }
    if (s.includes("prepar") || s.includes("confirm")) {
      return <FaUtensils />;
    }
    return <FaClock />;
  };

  const getItemImage = (item) => {
    const itemName =
      item.name ||
      item.title ||
      item.foodName ||
      item.foodId?.name ||
      "";

    const rawImage =
      item.image ||
      item.imageUrl ||
      item.foodImage ||
      item.foodId?.image ||
      item.food?.image ||
      item.product?.image;

    return getFoodImage(itemName, rawImage);
  };

  const handleImageError = (event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = "/pizza.png";
  };

  if (loading) {
    return (
      <div className="orders-page">
        <div className="orders-container">
          <div className="orders-loading-card">
            <div className="orders-spinner"></div>
            <h2>Fetching Your Orders</h2>
            <p>Please hold on while we retrieve your delicious history...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="orders-page">
        <div className="orders-container">
          <div className="orders-header">
            <div>
              <span className="orders-eyebrow">QUICKBITE ORDERS</span>
              <h1>My Orders</h1>
              <p>Track and view your food orders.</p>
            </div>
          </div>

          <div className="orders-error">
            <p>{error}</p>

            {error.toLowerCase().includes("log in") ||
            error.toLowerCase().includes("unauthorized") ||
            error.toLowerCase().includes("token") ? (
              <button
                type="button"
                className="orders-button"
                onClick={() => navigate("/login")}
              >
                Go to Login
              </button>
            ) : (
              <button
                type="button"
                className="orders-button"
                onClick={fetchOrders}
              >
                Try Again
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="orders-container">
        {/* PAGE HEADER */}
        <div className="orders-header">
          <div>
            <div className="orders-eyebrow-row">
              <span className="orders-eyebrow">YOUR ORDERS</span>
              {orders.length > 0 && (
                <span className="orders-count-badge">
                  {orders.length} {orders.length === 1 ? "Order" : "Orders"} Placed
                </span>
              )}
            </div>
            <h1>Order History</h1>
            <p>Real-time tracking and complete history of your past orders.</p>
          </div>

          <div className="orders-header-actions">
            <button
              type="button"
              className="orders-refresh-button"
              onClick={fetchOrders}
              title="Refresh Orders"
            >
              <FaRedo /> <span>Refresh</span>
            </button>
            <button
              type="button"
              className="orders-shop-button"
              onClick={() => navigate("/restaurants")}
            >
              <FaUtensils /> <span>Order Food</span>
            </button>
          </div>
        </div>

        {/* EMPTY ORDERS STATE */}
        {orders.length === 0 ? (
          <div className="orders-empty">
            <div className="orders-empty-icon">ðŸ½ï¸</div>
            <h2>No Orders Placed Yet</h2>
            <p>
              Your food journey begins here! Explore our top-rated restaurants
              and order hot, fresh meals delivered straight to your door.
            </p>
            <button
              type="button"
              className="orders-button orders-empty-cta"
              onClick={() => navigate("/restaurants")}
            >
              <FaShoppingBag /> Browse Restaurants
            </button>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order, index) => {
              const items = Array.isArray(order.items) ? order.items : [];

              const subtotal = Number(order.subtotal ?? order.subTotal ?? 0);
              const deliveryFee = Number(
                order.deliveryFee ?? order.deliveryCharge ?? 0
              );
              const taxes = Number(order.taxes ?? order.tax ?? 0);
              const total = Number(
                order.total ?? order.totalAmount ?? subtotal + deliveryFee + taxes
              );

              // Extract Restaurant Name
              const restaurantName =
                order.restaurantName ||
                order.restaurant?.name ||
                items[0]?.restaurant ||
                "QuickBite Partner Restaurant";

              // Extract Address
              const address = order.address || {};
              const addressText =
                typeof address === "string"
                  ? address
                  : [
                      address.fullName || address.name,
                      address.phone || address.contact,
                      address.building,
                      address.addressLine1 || address.street || address.address,
                      address.addressLine2,
                      address.location,
                      address.landmark,
                      address.city,
                      address.state,
                      address.pincode || address.zipCode,
                    ]
                      .filter(Boolean)
                      .join(", ");

              const isPaid =
                String(order.paymentStatus || "").toLowerCase() === "paid" ||
                String(order.paymentStatus || "").toLowerCase() === "completed" ||
                String(order.paymentStatus || "").toLowerCase() === "success";

              const orderIdDisplay =
                order.orderNumber ||
                (order._id ? `QB-${order._id.slice(-6).toUpperCase()}` : `QB-#${index + 1}`);

              return (
                <article
                  className="order-card"
                  key={order._id || order.orderNumber || index}
                >
                  {/* CARD HEADER */}
                  <div className="order-card-header">
                    <div className="order-header-main">
                      <div className="order-restaurant-info">
                        <div className="order-store-icon">
                          <FaStore />
                        </div>
                        <div>
                          <h2 className="order-restaurant-name">
                            {restaurantName}
                          </h2>
                          <div className="order-meta-row">
                            <span className="order-id-tag">
                              {orderIdDisplay}
                            </span>
                            <span className="order-meta-dot">â€¢</span>
                            <span className="order-date-text">
                              <FaClock className="order-meta-icon" />{" "}
                              {formatDate(order.createdAt || order.orderDate)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="order-status-group">
                      {/* ORDER STATUS BADGE */}
                      <span
                        className={`order-status-badge ${getStatusClass(
                          order.status
                        )}`}
                      >
                        {getStatusIcon(order.status)}
                        <span>{order.status || "Confirmed"}</span>
                      </span>

                      {/* PAYMENT STATUS PILL (NO UPI TEXT, JUST STATUS) */}
                      <span
                        className={`order-payment-pill ${
                          isPaid ? "paid" : "pending"
                        }`}
                      >
                        {isPaid ? (
                          <>
                            <FaCheckCircle /> <span>Paid</span>
                          </>
                        ) : (
                          <>
                            <FaClock /> <span>{order.paymentStatus || "Pending"}</span>
                          </>
                        )}
                      </span>
                    </div>
                  </div>

                  {/* ORDER ITEMS LIST */}
                  <div className="order-items-container">
                    <div className="order-items-header">
                      <FaReceipt className="order-items-icon" />
                      <h3>Ordered Dishes ({items.length})</h3>
                    </div>

                    {items.length === 0 ? (
                      <p className="order-no-items">
                        Item details are currently unavailable.
                      </p>
                    ) : (
                      <div className="order-items-grid">
                        {items.map((item, itemIndex) => (
                          <div
                            className="order-item-row"
                            key={
                              item._id ||
                              item.foodId?._id ||
                              item.foodId ||
                              `${item.name || item.title}-${itemIndex}`
                            }
                          >
                            <img
                              className="order-item-thumbnail"
                              src={getItemImage(item)}
                              alt={
                                item.name ||
                                item.title ||
                                item.foodName ||
                                "Ordered food"
                              }
                              loading="lazy"
                              onError={handleImageError}
                            />

                            <div className="order-item-info">
                              <div className="order-item-name-row">
                                <span className="order-item-title">
                                  {item.name ||
                                    item.title ||
                                    item.foodName ||
                                    item.foodId?.name ||
                                    "Food Item"}
                                </span>
                              </div>
                              <span className="order-item-qty">
                                Quantity: <strong>{item.quantity || 1}</strong>
                              </span>
                            </div>

                            <div className="order-item-cost">
                              {formatPrice(
                                Number(item.price ?? item.amount ?? 0) *
                                  Number(item.quantity || 1)
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* CARD BODY: DELIVERY ADDRESS & RECEIPT SUMMARY */}
                  <div className="order-card-body">
                    {/* DELIVERY ADDRESS */}
                    {addressText ? (
                      <div className="order-address-box">
                        <div className="order-address-icon">
                          <FaMapMarkerAlt />
                        </div>
                        <div className="order-address-content">
                          <h4>Delivery Destination</h4>
                          <p>{addressText}</p>
                        </div>
                      </div>
                    ) : (
                      <div className="order-address-box">
                        <div className="order-address-icon">
                          <FaMapMarkerAlt />
                        </div>
                        <div className="order-address-content">
                          <h4>Delivery Destination</h4>
                          <p>Standard Home Delivery, Pune</p>
                        </div>
                      </div>
                    )}

                    {/* RECEIPT SUMMARY */}
                    <div className="order-bill-summary">
                      <div className="bill-row">
                        <span>Items Subtotal</span>
                        <span>{formatPrice(subtotal)}</span>
                      </div>

                      <div className="bill-row">
                        <span>Delivery Partner Fee</span>
                        <span>
                          {deliveryFee === 0 ? (
                            <strong className="free-tag">FREE</strong>
                          ) : (
                            formatPrice(deliveryFee)
                          )}
                        </span>
                      </div>

                      <div className="bill-row">
                        <span>Govt Taxes & Restaurant Packaging</span>
                        <span>{formatPrice(taxes)}</span>
                      </div>

                      <div className="bill-divider" />

                      <div className="bill-total-row">
                        <div>
                          <strong>Total Paid</strong>
                          <span className="tax-inclusive-tag">
                            (Inclusive of all taxes)
                          </span>
                        </div>
                        <strong className="bill-grand-total">
                          {formatPrice(total)}
                        </strong>
                      </div>
                    </div>
                  </div>

                  {/* CARD FOOTER ACTIONS */}
                  <div className="order-card-footer">
                    <div className="order-footer-note">
                      <span>âœ“ Order verified and prepared by restaurant partner</span>
                    </div>

                    <div className="order-footer-actions">
                      <button
                        type="button"
                        className="order-reorder-btn"
                        onClick={() => navigate("/restaurants")}
                      >
                        <FaRedo /> <span>Order Again</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* BOTTOM BACK TO SHOPPING BUTTON */}
        <div className="orders-bottom-bar">
          <button
            type="button"
            className="orders-continue-button"
            onClick={() => navigate("/restaurants")}
          >
            <FaArrowLeft /> <span>Back to Restaurants</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Orders;

