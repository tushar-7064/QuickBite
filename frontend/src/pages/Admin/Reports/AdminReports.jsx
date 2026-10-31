import React, { useEffect, useMemo, useState } from "react";
import {
  FaChartLine,
  FaShoppingBag,
  FaRupeeSign,
  FaCheckCircle,
  FaClock,
  FaTruck,
  FaBoxOpen,
  FaSyncAlt,
  FaUtensils,
  FaArrowUp,
  FaArrowDown,
} from "react-icons/fa";

import "./AdminReports.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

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

const AdminReports = () => {
  const [orders, setOrders] = useState([]);
  const [restaurants, setRestaurants] = useState([]);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  // ==========================================
  // Fetch Reports Data
  // ==========================================

  const fetchReports = async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const [ordersResponse, restaurantsResponse] = await Promise.all([
        fetch(`${API_URL}/api/orders`, {
          headers: getAuthHeaders(),
        }),
        fetch(`${API_URL}/api/restaurants`),
      ]);

      if (!ordersResponse.ok) {
        throw new Error("Failed to fetch orders");
      }

      if (!restaurantsResponse.ok) {
        throw new Error("Failed to fetch restaurants");
      }

      const ordersData = await ordersResponse.json();
      const restaurantsData = await restaurantsResponse.json();

      setOrders(
        Array.isArray(ordersData?.orders)
          ? ordersData.orders
          : Array.isArray(ordersData)
          ? ordersData
          : []
      );

      setRestaurants(
        Array.isArray(restaurantsData?.restaurants)
          ? restaurantsData.restaurants
          : Array.isArray(restaurantsData)
          ? restaurantsData
          : []
      );
    } catch (err) {
      console.error("Reports error:", err);
      setError(
        err.message ||
          "Unable to load reports. Please make sure the backend is running."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  // ==========================================
  // Report Calculations
  // ==========================================

  const reportData = useMemo(() => {
    const totalOrders = orders.length;

    const deliveredOrders = orders.filter(
      (order) => order.status === "Delivered"
    );

    const pendingOrders = orders.filter((order) =>
      ["New", "Confirmed", "Preparing", "Ready", "Out for Delivery"].includes(
        order.status
      )
    );

    const cancelledOrders = orders.filter(
      (order) => order.status === "Cancelled"
    );

    // Revenue should normally count delivered/paid orders.
    // Here we use all non-cancelled orders with a valid total.
    const validRevenueOrders = orders.filter(
      (order) =>
        order.status !== "Cancelled" &&
        Number(order.total) >= 0
    );

    const totalRevenue = validRevenueOrders.reduce(
      (sum, order) => sum + Number(order.total || 0),
      0
    );

    const averageOrderValue =
      validRevenueOrders.length > 0
        ? totalRevenue / validRevenueOrders.length
        : 0;

    const deliveredRevenue = deliveredOrders.reduce(
      (sum, order) => sum + Number(order.total || 0),
      0
    );

    const pendingRevenue = pendingOrders.reduce(
      (sum, order) => sum + Number(order.total || 0),
      0
    );

    // Status counts
    const statusCounts = {
      New: 0,
      Confirmed: 0,
      Preparing: 0,
      Ready: 0,
      "Out for Delivery": 0,
      Delivered: 0,
      Cancelled: 0,
    };

    orders.forEach((order) => {
      if (statusCounts[order.status] !== undefined) {
        statusCounts[order.status]++;
      }
    });

    // Restaurant report
    const restaurantStats = {};

    orders.forEach((order) => {
      if (!Array.isArray(order.items)) return;

      order.items.forEach((item) => {
        const restaurantName = item.restaurant || "QuickBite";

        if (!restaurantStats[restaurantName]) {
          restaurantStats[restaurantName] = {
            name: restaurantName,
            orders: 0,
            revenue: 0,
            items: 0,
          };
        }

        restaurantStats[restaurantName].orders += 1;
        restaurantStats[restaurantName].revenue +=
          Number(item.price || 0) * Number(item.quantity || 1);

        restaurantStats[restaurantName].items += Number(
          item.quantity || 1
        );
      });
    });

    const topRestaurants = Object.values(restaurantStats)
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);

    // Food report
    const foodStats = {};

    orders.forEach((order) => {
      if (!Array.isArray(order.items)) return;

      order.items.forEach((item) => {
        const name = item.name || "Unknown Food";

        if (!foodStats[name]) {
          foodStats[name] = {
            name,
            quantity: 0,
            revenue: 0,
          };
        }

        foodStats[name].quantity += Number(item.quantity || 1);

        foodStats[name].revenue +=
          Number(item.price || 0) * Number(item.quantity || 1);
      });
    });

    const topFoods = Object.values(foodStats)
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5);

    // Payment stats
    const onlineOrders = orders.filter(
      (order) =>
        String(order.paymentMethod || "").toLowerCase().includes("online")
    );

    const cashOrders = orders.filter(
      (order) =>
        String(order.paymentMethod || "").toLowerCase().includes("cash")
    );

    return {
      totalOrders,
      deliveredOrders: deliveredOrders.length,
      pendingOrders: pendingOrders.length,
      cancelledOrders: cancelledOrders.length,
      totalRevenue,
      deliveredRevenue,
      pendingRevenue,
      averageOrderValue,
      statusCounts,
      topRestaurants,
      topFoods,
      onlineOrders: onlineOrders.length,
      cashOrders: cashOrders.length,
    };
  }, [orders]);

  // ==========================================
  // Helpers
  // ==========================================

  const formatCurrency = (value) => {
    return `â‚¹${Number(value || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 0,
    })}`;
  };

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Delivered":
        return "status-delivered";

      case "Preparing":
        return "status-preparing";

      case "Ready":
        return "status-ready";

      case "Out for Delivery":
        return "status-delivery";

      case "Cancelled":
        return "status-cancelled";

      case "Confirmed":
        return "status-confirmed";

      default:
        return "status-new";
    }
  };

  // ==========================================
  // Loading
  // ==========================================

  if (loading) {
    return (
      <div className="admin-reports-page">
        <div className="reports-loading">
          <div className="reports-spinner"></div>
          <p>Loading reports...</p>
        </div>
      </div>
    );
  }

  // ==========================================
  // Main UI
  // ==========================================

  return (
    <div className="admin-reports-page">

      {/* ======================================
          Header
          ====================================== */}

      <div className="reports-header">

        <div>
          <div className="reports-title-row">
            <FaChartLine />
            <h1>Reports & Analytics</h1>
          </div>

          <p>
            Track QuickBite orders, revenue, restaurants and performance.
          </p>
        </div>

        <button
          className="reports-refresh-btn"
          onClick={() => fetchReports(true)}
          disabled={refreshing}
        >
          <FaSyncAlt className={refreshing ? "spin" : ""} />

          {refreshing ? "Refreshing..." : "Refresh"}
        </button>

      </div>


      {/* ======================================
          Error
          ====================================== */}

      {error && (
        <div className="reports-error">
          {error}
        </div>
      )}


      {/* ======================================
          Summary Cards
          ====================================== */}

      <div className="report-stat-grid">

        {/* Revenue */}

        <div className="report-stat-card revenue-card">

          <div className="report-stat-icon">
            <FaRupeeSign />
          </div>

          <div className="report-stat-content">
            <span>Total Revenue</span>

            <h2>
              {formatCurrency(reportData.totalRevenue)}
            </h2>

            <small>
              From {reportData.totalOrders} orders
            </small>
          </div>

          <div className="stat-trend positive">
            <FaArrowUp />
          </div>

        </div>


        {/* Orders */}

        <div className="report-stat-card orders-card">

          <div className="report-stat-icon">
            <FaShoppingBag />
          </div>

          <div className="report-stat-content">
            <span>Total Orders</span>

            <h2>{reportData.totalOrders}</h2>

            <small>
              All orders
            </small>
          </div>

        </div>


        {/* Average */}

        <div className="report-stat-card average-card">

          <div className="report-stat-icon">
            <FaChartLine />
          </div>

          <div className="report-stat-content">
            <span>Average Order Value</span>

            <h2>
              {formatCurrency(reportData.averageOrderValue)}
            </h2>

            <small>
              Average per order
            </small>
          </div>

        </div>


        {/* Delivered */}

        <div className="report-stat-card delivered-card">

          <div className="report-stat-icon">
            <FaCheckCircle />
          </div>

          <div className="report-stat-content">
            <span>Delivered</span>

            <h2>{reportData.deliveredOrders}</h2>

            <small>
              {formatCurrency(reportData.deliveredRevenue)} revenue
            </small>
          </div>

        </div>

      </div>


      {/* ======================================
          Second Statistics
          ====================================== */}

      <div className="secondary-stat-grid">

        <div className="mini-stat-card">
          <div className="mini-stat-icon pending">
            <FaClock />
          </div>

          <div>
            <span>Active Orders</span>
            <strong>{reportData.pendingOrders}</strong>
          </div>
        </div>


        <div className="mini-stat-card">
          <div className="mini-stat-icon delivery">
            <FaTruck />
          </div>

          <div>
            <span>Out for Delivery</span>
            <strong>
              {reportData.statusCounts["Out for Delivery"]}
            </strong>
          </div>
        </div>


        <div className="mini-stat-card">
          <div className="mini-stat-icon preparing">
            <FaBoxOpen />
          </div>

          <div>
            <span>Preparing</span>
            <strong>
              {reportData.statusCounts.Preparing}
            </strong>
          </div>
        </div>


        <div className="mini-stat-card">
          <div className="mini-stat-icon cancelled">
            <FaArrowDown />
          </div>

          <div>
            <span>Cancelled</span>
            <strong>{reportData.cancelledOrders}</strong>
          </div>
        </div>

      </div>


      {/* ======================================
          Main Report Grid
          ====================================== */}

      <div className="reports-main-grid">

        {/* ====================================
            Order Status
            ==================================== */}

        <div className="report-panel">

          <div className="panel-header">
            <div>
              <h3>Order Status</h3>
              <p>Current order distribution</p>
            </div>

            <FaShoppingBag />
          </div>

          <div className="status-report-list">

            {Object.entries(reportData.statusCounts).map(
              ([status, count]) => {

                const percentage =
                  reportData.totalOrders > 0
                    ? (count / reportData.totalOrders) * 100
                    : 0;

                return (
                  <div
                    className="status-report-row"
                    key={status}
                  >

                    <div className="status-report-info">

                      <span
                        className={`status-dot ${getStatusClass(
                          status
                        )}`}
                      ></span>

                      <span>{status}</span>

                      <strong>{count}</strong>

                    </div>

                    <div className="status-progress">

                      <div
                        className={`status-progress-bar ${getStatusClass(
                          status
                        )}`}
                        style={{
                          width: `${percentage}%`,
                        }}
                      ></div>

                    </div>

                  </div>
                );
              }
            )}

          </div>

        </div>


        {/* ====================================
            Payment Methods
            ==================================== */}

        <div className="report-panel">

          <div className="panel-header">

            <div>
              <h3>Payment Methods</h3>
              <p>Order payment distribution</p>
            </div>

            <FaRupeeSign />

          </div>

          <div className="payment-report">

            <div className="payment-item">

              <div className="payment-circle online">
                {reportData.onlineOrders}
              </div>

              <div>
                <strong>Online Payment</strong>
                <span>
                  {reportData.onlineOrders} orders
                </span>
              </div>

            </div>


            <div className="payment-item">

              <div className="payment-circle cash">
                {reportData.cashOrders}
              </div>

              <div>
                <strong>Cash on Delivery</strong>
                <span>
                  {reportData.cashOrders} orders
                </span>
              </div>

            </div>

          </div>

        </div>

      </div>


      {/* ======================================
          Top Restaurants + Top Foods
          ====================================== */}

      <div className="reports-two-column">

        {/* Top Restaurants */}

        <div className="report-panel">

          <div className="panel-header">

            <div>
              <h3>Top Restaurants</h3>
              <p>Based on generated revenue</p>
            </div>

            <FaUtensils />

          </div>


          {reportData.topRestaurants.length === 0 ? (
            <div className="empty-report">
              No restaurant order data available.
            </div>
          ) : (
            <div className="ranking-list">

              {reportData.topRestaurants.map(
                (restaurant, index) => (
                  <div
                    className="ranking-item"
                    key={restaurant.name}
                  >

                    <div className="ranking-number">
                      {index + 1}
                    </div>

                    <div className="ranking-info">

                      <strong>
                        {restaurant.name}
                      </strong>

                      <span>
                        {restaurant.items} items
                      </span>

                    </div>

                    <div className="ranking-value">

                      <strong>
                        {formatCurrency(
                          restaurant.revenue
                        )}
                      </strong>

                      <span>
                        {restaurant.orders} orders
                      </span>

                    </div>

                  </div>
                )
              )}

            </div>
          )}

        </div>


        {/* Top Foods */}

        <div className="report-panel">

          <div className="panel-header">

            <div>
              <h3>Popular Foods</h3>
              <p>Most ordered food items</p>
            </div>

            <FaShoppingBag />

          </div>


          {reportData.topFoods.length === 0 ? (
            <div className="empty-report">
              No food order data available.
            </div>
          ) : (
            <div className="ranking-list">

              {reportData.topFoods.map(
                (food, index) => (
                  <div
                    className="ranking-item"
                    key={food.name}
                  >

                    <div className="ranking-number">
                      {index + 1}
                    </div>

                    <div className="ranking-info">

                      <strong>
                        {food.name}
                      </strong>

                      <span>
                        {food.quantity} sold
                      </span>

                    </div>

                    <div className="ranking-value">

                      <strong>
                        {formatCurrency(food.revenue)}
                      </strong>

                    </div>

                  </div>
                )
              )}

            </div>
          )}

        </div>

      </div>


      {/* ======================================
          Recent Orders
          ====================================== */}

      <div className="report-panel recent-orders-panel">

        <div className="panel-header">

          <div>
            <h3>Recent Orders</h3>
            <p>Latest QuickBite orders</p>
          </div>

          <FaClock />

        </div>


        {orders.length === 0 ? (
          <div className="empty-report">
            No orders available.
          </div>
        ) : (

          <div className="reports-table-wrapper">

            <table className="reports-table">

              <thead>
                <tr>
                  <th>Order</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Payment</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>

                {orders
                  .slice(0, 10)
                  .map((order) => (

                    <tr key={order._id}>

                      <td>
                        <strong>
                          {order.orderNumber ||
                            order._id?.slice(-6) ||
                            "Order"}
                        </strong>
                      </td>

                      <td>
                        {order.customer?.name ||
                          order.address?.name ||
                          "Customer"}
                      </td>

                      <td>
                        {formatDate(order.createdAt)}
                      </td>

                      <td>
                        {Array.isArray(order.items)
                          ? order.items.reduce(
                              (sum, item) =>
                                sum +
                                Number(
                                  item.quantity || 1
                                ),
                              0
                            )
                          : 0}
                      </td>

                      <td>
                        <strong>
                          {formatCurrency(order.total)}
                        </strong>
                      </td>

                      <td>
                        {order.paymentMethod ||
                          "Online Payment"}
                      </td>

                      <td>
                        <span
                          className={`table-status ${getStatusClass(
                            order.status
                          )}`}
                        >
                          {order.status || "New"}
                        </span>
                      </td>

                    </tr>

                  ))}

              </tbody>

            </table>

          </div>

        )}

      </div>


      {/* ======================================
          Footer Summary
          ====================================== */}

      <div className="reports-footer-summary">

        <div>
          <span>Total Restaurants</span>
          <strong>{restaurants.length}</strong>
        </div>

        <div>
          <span>Total Orders</span>
          <strong>{reportData.totalOrders}</strong>
        </div>

        <div>
          <span>Delivered Revenue</span>
          <strong>
            {formatCurrency(reportData.deliveredRevenue)}
          </strong>
        </div>

        <div>
          <span>Pending Revenue</span>
          <strong>
            {formatCurrency(reportData.pendingRevenue)}
          </strong>
        </div>

      </div>

    </div>
  );
};

export default AdminReports;
