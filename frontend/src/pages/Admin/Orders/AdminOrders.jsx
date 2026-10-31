import { useEffect, useMemo, useState } from "react";
import {
  FaSearch,
  FaSyncAlt,
  FaEye,
  FaTrash,
  FaTimes,
  FaShoppingBag,
  FaRupeeSign,
  FaClock,
  FaCheckCircle,
  FaTruck,
  FaBoxOpen,
  FaUser,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaCreditCard,
  FaCalendarAlt,
  FaUtensils,
  FaCheck,
  FaFilter,
} from "react-icons/fa";
import { getImageUrl } from "../../../utils/imageHelper";

import "./AdminOrders.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

const STATUS_OPTIONS = [
  "New",
  "Confirmed",
  "Preparing",
  "Ready",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
];

// Auth headers helper for admin requests
const getAuthHeaders = () => {
  const token =
    localStorage.getItem("token") ||
    localStorage.getItem("quickbite_token") ||
    localStorage.getItem("admin_token");

  return {
    "Content-Type": "application/json",
    "x-admin-auth": "true",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);
  const [statusNotification, setStatusNotification] = useState("");

  // =========================================================
  // FETCH ORDERS
  // =========================================================
  const fetchOrders = async (showLoader = true) => {
    try {
      if (showLoader) {
        setLoading(true);
      } else {
        setRefreshing(true);
      }

      setError("");

      const response = await fetch(`${API_URL}/api/orders`, {
        headers: getAuthHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch orders.");
      }

      setOrders(Array.isArray(data.orders) ? data.orders : []);
    } catch (err) {
      console.error("Fetch orders error:", err);
      setError(err.message || "Unable to load orders.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // =========================================================
  // FORMAT CURRENCY
  // =========================================================
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Number(amount) || 0);
  };

  // =========================================================
  // FORMAT DATE
  // =========================================================
  const formatDate = (date) => {
    if (!date) return "â€”";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // =========================================================
  // STATUS CLASS
  // =========================================================
  const getStatusClass = (status) => {
    return (status || "New")
      .toLowerCase()
      .replace(/\s+/g, "-");
  };

  // =========================================================
  // FILTER ORDERS
  // =========================================================
  const filteredOrders = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return orders.filter((order) => {
      const customerName =
        order.customer?.name?.toLowerCase() || "";

      const customerEmail =
        order.customer?.email?.toLowerCase() || "";

      const customerPhone =
        order.customer?.phone?.toLowerCase() || "";

      const orderNumber =
        order.orderNumber?.toLowerCase() || "";

      const matchesSearch =
        !searchText ||
        orderNumber.includes(searchText) ||
        customerName.includes(searchText) ||
        customerEmail.includes(searchText) ||
        customerPhone.includes(searchText);

      const matchesStatus =
        statusFilter === "All" ||
        order.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

  // =========================================================
  // STATISTICS
  // =========================================================
  const statistics = useMemo(() => {
    const totalOrders = orders.length;

    const newOrders = orders.filter(
      (order) =>
        order.status === "New" ||
        order.status === "Confirmed"
    ).length;

    const preparingOrders = orders.filter(
      (order) =>
        order.status === "Preparing" ||
        order.status === "Ready"
    ).length;

    const deliveryOrders = orders.filter(
      (order) => order.status === "Out for Delivery"
    ).length;

    const deliveredOrders = orders.filter(
      (order) => order.status === "Delivered"
    ).length;

    const revenue = orders
      .filter((order) => order.status !== "Cancelled")
      .reduce(
        (total, order) => total + Number(order.total || 0),
        0
      );

    return {
      totalOrders,
      newOrders,
      preparingOrders,
      deliveryOrders,
      deliveredOrders,
      revenue,
    };
  }, [orders]);

  // =========================================================
  // UPDATE STATUS
  // =========================================================
  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      setUpdatingId(orderId);

      const response = await fetch(
        `${API_URL}/api/orders/${orderId}/status`,
        {
          method: "PATCH",
          headers: getAuthHeaders(),
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to update order status."
        );
      }

      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order._id === orderId
            ? {
              ...order,
              status: newStatus,
            }
            : order
        )
      );

      setSelectedOrder((previous) =>
        previous?._id === orderId
          ? {
            ...previous,
            status: newStatus,
          }
          : previous
      );

      setStatusNotification(`Order #${(orderId || "").slice(-6).toUpperCase()} updated to "${newStatus}" successfully!`);
      setTimeout(() => setStatusNotification(""), 3500);
    } catch (err) {
      console.error("Status update error:", err);
      alert(err.message || "Failed to update order status.");
    } finally {
      setUpdatingId(null);
    }
  };

  // =========================================================
  // DELETE ORDER
  // =========================================================
  const deleteOrder = async (orderId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this order?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(orderId);

      const response = await fetch(
        `${API_URL}/api/orders/${orderId}`,
        {
          method: "DELETE",
          headers: getAuthHeaders(),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to delete order."
        );
      }

      setOrders((previousOrders) =>
        previousOrders.filter(
          (order) => order._id !== orderId
        )
      );

      if (selectedOrder?._id === orderId) {
        setSelectedOrder(null);
      }

      setStatusNotification("Order deleted successfully.");
      setTimeout(() => setStatusNotification(""), 3000);
    } catch (err) {
      console.error("Delete order error:", err);
      alert(err.message || "Failed to delete order.");
    } finally {
      setDeletingId(null);
    }
  };

  // =========================================================
  // LOADING
  // =========================================================
  if (loading) {
    return (
      <div className="admin-orders-loading">
        <div className="admin-orders-spinner"></div>
        <h3>Loading Orders...</h3>
        <p>Please wait while we fetch the latest orders.</p>
      </div>
    );
  }

  return (
    <div className="admin-orders-page">

      {/* =====================================================
          HEADER
      ===================================================== */}
      <div className="admin-orders-header">
        <div>
          <span className="admin-page-label">
            QUICKBITE ADMIN
          </span>

          <h1>Orders Management</h1>

          <p>
            Manage customer orders, payments and delivery
            status from one place.
          </p>
        </div>


        <button
          type="button"
          className="admin-refresh-btn"
          onClick={() => fetchOrders(false)}
          disabled={refreshing}
        >
          <FaSyncAlt
            className={refreshing ? "spinning" : ""}
          />

          {refreshing ? "Refreshing..." : "Refresh Orders"}
        </button>
      </div>

      {/* =====================================================
          NOTIFICATION TOAST
      ===================================================== */}
      {statusNotification && (
        <div className="admin-status-toast">
          <FaCheckCircle />
          <span>{statusNotification}</span>
        </div>
      )}

      {/* =====================================================
          ERROR
      ===================================================== */}
      {error && (
        <div className="admin-orders-error">
          <strong>Unable to load orders</strong>
          <span>{error}</span>

          <button
            type="button"
            onClick={() => fetchOrders()}
          >
            Try Again
          </button>
        </div>
      )}

      {/* =====================================================
          STATISTICS
      ===================================================== */}
      <div className="orders-statistics">

        <div className="order-stat-card">
          <div className="order-stat-icon total">
            <FaShoppingBag />
          </div>

          <div>
            <span>Total Orders</span>
            <strong>{statistics.totalOrders}</strong>
          </div>
        </div>

        <div className="order-stat-card">
          <div className="order-stat-icon new">
            <FaClock />
          </div>

          <div>
            <span>New Orders</span>
            <strong>{statistics.newOrders}</strong>
          </div>
        </div>

        <div className="order-stat-card">
          <div className="order-stat-icon preparing">
            <FaBoxOpen />
          </div>

          <div>
            <span>Preparing</span>
            <strong>{statistics.preparingOrders}</strong>
          </div>
        </div>

        <div className="order-stat-card">
          <div className="order-stat-icon delivery">
            <FaTruck />
          </div>

          <div>
            <span>Out for Delivery</span>
            <strong>{statistics.deliveryOrders}</strong>
          </div>
        </div>

        <div className="order-stat-card">
          <div className="order-stat-icon delivered">
            <FaCheckCircle />
          </div>

          <div>
            <span>Delivered</span>
            <strong>{statistics.deliveredOrders}</strong>
          </div>
        </div>

        <div className="order-stat-card">
          <div className="order-stat-icon revenue">
            <FaRupeeSign />
          </div>

          <div>
            <span>Total Revenue</span>
            <strong>
              {formatCurrency(statistics.revenue)}
            </strong>
          </div>
        </div>

      </div>

      {/* =====================================================
          FILTER BAR
      ===================================================== */}
      <div className="orders-filter-card">

        <div className="orders-filter-top">
          <div className="orders-search">
            <FaSearch />

            <input
              type="text"
              placeholder="Search order ID, customer, email, dish or phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="orders-result-count">
            Showing{" "}
            <strong>{filteredOrders.length}</strong>{" "}
            of {orders.length} orders
          </div>
        </div>

        {/* Dynamic Status Tabs */}
        <div className="orders-status-tabs">
          <button
            type="button"
            className={`status-tab-btn ${statusFilter === "All" ? "active" : ""}`}
            onClick={() => setStatusFilter("All")}
          >
            All Orders <span className="tab-count">{orders.length}</span>
          </button>
          {STATUS_OPTIONS.map((status) => {
            const count = orders.filter((o) => o.status === status).length;
            return (
              <button
                key={status}
                type="button"
                className={`status-tab-btn ${statusFilter === status ? "active" : ""}`}
                onClick={() => setStatusFilter(status)}
              >
                {status} <span className="tab-count">{count}</span>
              </button>
            );
          })}
        </div>

      </div>

      {/* =====================================================
          ORDERS TABLE
      ===================================================== */}
      <div className="orders-table-card">

        <div className="orders-table-header">
          <div>
            <h2>All Orders</h2>
            <p>Latest customer orders</p>
          </div>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="orders-empty">

            <div className="orders-empty-icon">
              <FaShoppingBag />
            </div>

            <h3>No Orders Found</h3>

            <p>
              {search || statusFilter !== "All"
                ? "Try changing your search or filter."
                : "There are no orders available yet."}
            </p>

          </div>
        ) : (
          <div className="orders-table-wrapper">

            <table className="orders-table">

              <thead>
                <tr>
                  <th>Order</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Payment</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredOrders.map((order) => (

                  <tr key={order._id}>

                    {/* ORDER */}
                    <td>
                      <div className="order-number">
                        #{order.orderNumber || "N/A"}
                      </div>

                      <small>
                        {order._id
                          ? order._id.slice(-8).toUpperCase()
                          : ""}
                      </small>
                    </td>

                    {/* CUSTOMER */}
                    <td>
                      <div className="order-customer">

                        <div className="customer-avatar">
                          {(order.customer?.name ||
                            "C")
                            .charAt(0)
                            .toUpperCase()}
                        </div>

                        <div>
                          <strong>
                            {order.customer?.name ||
                              "Guest Customer"}
                          </strong>

                          <span>
                            {order.customer?.phone ||
                              order.customer?.email ||
                              "No contact"}
                          </span>
                        </div>

                      </div>
                    </td>

                    {/* ITEMS */}
                    <td>
                      <div className="order-items-cell">

                        <strong>
                          {order.items?.length || 0} item
                          {order.items?.length === 1
                            ? ""
                            : "s"}
                        </strong>

                        <span>
                          {order.items
                            ?.slice(0, 2)
                            .map((item) => item.name)
                            .join(", ") || "â€”"}

                          {order.items?.length > 2
                            ? "..."
                            : ""}
                        </span>

                      </div>
                    </td>

                    {/* TOTAL */}
                    <td>
                      <strong className="order-total">
                        {formatCurrency(order.total)}
                      </strong>
                    </td>

                    {/* PAYMENT */}
                    <td>
                      <div className="payment-cell">

                        {order.paymentMethod &&
                          order.paymentMethod.trim().toUpperCase() !== "UPI" && (
                            <strong>{order.paymentMethod}</strong>
                          )}

                        <span
                          className={`payment-status ${(
                            order.paymentStatus ||
                            "Pending"
                          )
                            .toLowerCase()
                            .replace(/\s+/g, "-")
                            }`}
                        >
                          {order.paymentStatus ||
                            "Pending"}
                        </span>

                      </div>
                    </td>

                    {/* STATUS */}
                    <td>
                      <select
                        className={`order-status-select ${getStatusClass(
                          order.status
                        )}`}
                        value={order.status || "New"}
                        disabled={
                          updatingId === order._id
                        }
                        onChange={(e) =>
                          updateOrderStatus(
                            order._id,
                            e.target.value
                          )
                        }
                      >
                        {STATUS_OPTIONS.map(
                          (status) => (
                            <option
                              key={status}
                              value={status}
                            >
                              {status}
                            </option>
                          )
                        )}
                      </select>
                    </td>

                    {/* DATE */}
                    <td>
                      <div className="order-date">

                        <strong>
                          {formatDate(order.createdAt)}
                        </strong>

                        <span>
                          {formatTime(order.createdAt)}
                        </span>

                      </div>
                    </td>

                    {/* ACTIONS */}
                    <td>
                      <div className="order-actions">

                        <button
                          type="button"
                          className="order-action-btn view"
                          title="View Order"
                          onClick={() =>
                            setSelectedOrder(order)
                          }
                        >
                          <FaEye />
                        </button>

                        <button
                          type="button"
                          className="order-action-btn delete"
                          title="Delete Order"
                          disabled={
                            deletingId === order._id
                          }
                          onClick={() =>
                            deleteOrder(order._id)
                          }
                        >
                          <FaTrash />
                        </button>

                      </div>
                    </td>

                  </tr>

                ))}
              </tbody>

            </table>

          </div>
        )}

      </div>

      {/* =====================================================
          ORDER DETAILS MODAL
      ===================================================== */}
      {selectedOrder && (
        <div
          className="order-modal-overlay"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="order-modal"
            onClick={(e) => e.stopPropagation()}
          >

            {/* MODAL HEADER */}
            <div className="order-modal-header">

              <div>
                <span>ORDER DETAILS</span>

                <h2>
                  #{selectedOrder.orderNumber ||
                    "N/A"}
                </h2>
              </div>

              <button
                type="button"
                className="close-order-modal"
                onClick={() =>
                  setSelectedOrder(null)
                }
              >
                <FaTimes />
              </button>

            </div>

            {/* MODAL BODY */}
            <div className="order-modal-body">

              {/* CUSTOMER */}
              <div className="detail-section">

                <div className="detail-section-title">
                  <FaUser />
                  <h3>Customer Information</h3>
                </div>

                <div className="customer-detail-grid">

                  <div>
                    <span>Name</span>
                    <strong>
                      {selectedOrder.customer?.name ||
                        "â€”"}
                    </strong>
                  </div>

                  <div>
                    <span>Phone</span>
                    <strong>
                      {selectedOrder.customer?.phone ||
                        "â€”"}
                    </strong>
                  </div>

                  <div>
                    <span>Email</span>
                    <strong>
                      {selectedOrder.customer?.email ||
                        "â€”"}
                    </strong>
                  </div>

                </div>

              </div>

              {/* DELIVERY ADDRESS */}
              <div className="detail-section">

                <div className="detail-section-title">
                  <FaMapMarkerAlt />
                  <h3>Delivery Address</h3>
                </div>

                <div className="address-detail">

                  <strong>
                    {selectedOrder.address?.name ||
                      selectedOrder.customer?.name ||
                      "Customer"}
                  </strong>

                  <p>
                    {selectedOrder.address?.building
                      ? `${selectedOrder.address.building}, `
                      : ""}
                    {selectedOrder.address?.address ||
                      "Address not available"}
                  </p>

                  <p>
                    {selectedOrder.address?.location
                      ? `${selectedOrder.address.location}, `
                      : ""}
                    {selectedOrder.address?.city ||
                      "Pune"}
                    {selectedOrder.address?.state
                      ? `, ${selectedOrder.address.state}`
                      : ""}
                    {selectedOrder.address?.pincode
                      ? ` - ${selectedOrder.address.pincode}`
                      : ""}
                  </p>

                  {selectedOrder.address?.contact && (
                    <span>
                      <FaPhone />
                      {selectedOrder.address.contact}
                    </span>
                  )}

                </div>

              </div>

              {/* ITEMS */}
              <div className="detail-section">

                <div className="detail-section-title">
                  <FaShoppingBag />
                  <h3>Order Items</h3>
                </div>

                <div className="modal-items-list">

                  {selectedOrder.items?.map(
                    (item, index) => (

                      <div
                        className="modal-item"
                        key={`${item.id}-${index}`}
                      >

                        <div className="modal-item-image">

                          {item.image ? (
                            <img
                              src={getImageUrl(item.image)}
                              alt={item.name}
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = "/burger.png";
                              }}
                            />
                          ) : (
                            <FaUtensils />
                          )}

                        </div>

                        <div className="modal-item-info">

                          <strong>
                            {item.name}
                          </strong>

                          <span>
                            {item.restaurant ||
                              "QuickBite"}
                          </span>

                        </div>

                        <div className="modal-item-quantity">
                          x{item.quantity}
                        </div>

                        <div className="modal-item-price">
                          {formatCurrency(
                            Number(item.price) *
                            Number(
                              item.quantity || 1
                            )
                          )}
                        </div>

                      </div>

                    )
                  )}

                </div>

              </div>

              {/* PAYMENT */}
              <div className="detail-section">

                <div className="detail-section-title">
                  <FaCreditCard />
                  <h3>Payment Information</h3>
                </div>

                <div className="payment-detail-grid">

                  <div>
                    <span>Payment Method</span>
                    <strong>
                      {selectedOrder.paymentMethod &&
                        selectedOrder.paymentMethod.trim().toUpperCase() === "UPI"
                        ? "Online Payment"
                        : selectedOrder.paymentMethod || "Online Payment"}
                    </strong>
                  </div>

                  <div>
                    <span>Payment Status</span>

                    <strong
                      className={`modal-payment-status ${(
                        selectedOrder.paymentStatus ||
                        "Pending"
                      ).toLowerCase()
                        }`}
                    >
                      {selectedOrder.paymentStatus ||
                        "Pending"}
                    </strong>
                  </div>

                  {selectedOrder.paymentId && (
                    <div>
                      <span>Payment ID</span>
                      <strong>
                        {selectedOrder.paymentId}
                      </strong>
                    </div>
                  )}

                </div>

              </div>

              {/* ORDER TOTAL */}
              <div className="order-summary-box">

                <div>
                  <span>Subtotal</span>
                  <strong>
                    {formatCurrency(
                      selectedOrder.subtotal
                    )}
                  </strong>
                </div>

                <div>
                  <span>Delivery Fee</span>
                  <strong>
                    {formatCurrency(
                      selectedOrder.deliveryFee
                    )}
                  </strong>
                </div>

                <div>
                  <span>Taxes</span>
                  <strong>
                    {formatCurrency(
                      selectedOrder.taxes
                    )}
                  </strong>
                </div>

                <div className="grand-total">
                  <span>Total Amount</span>
                  <strong>
                    {formatCurrency(
                      selectedOrder.total
                    )}
                  </strong>
                </div>

              </div>

              {/* STATUS UPDATE */}
              <div className="modal-status-update">

                <div>
                  <span>Order Status</span>

                  <strong>
                    Update current status
                  </strong>
                </div>

                <select
                  className={`modal-status-select ${getStatusClass(
                    selectedOrder.status
                  )}`}
                  value={
                    selectedOrder.status || "New"
                  }
                  disabled={
                    updatingId === selectedOrder._id
                  }
                  onChange={(e) =>
                    updateOrderStatus(
                      selectedOrder._id,
                      e.target.value
                    )
                  }
                >
                  {STATUS_OPTIONS.map((status) => (
                    <option
                      key={status}
                      value={status}
                    >
                      {status}
                    </option>
                  ))}
                </select>

              </div>

              {/* DATE */}
              <div className="order-created-info">

                <FaCalendarAlt />

                <span>
                  Order placed on{" "}
                  <strong>
                    {formatDate(
                      selectedOrder.createdAt
                    )}
                  </strong>{" "}
                  at{" "}
                  <strong>
                    {formatTime(
                      selectedOrder.createdAt
                    )}
                  </strong>
                </span>

              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default AdminOrders;
