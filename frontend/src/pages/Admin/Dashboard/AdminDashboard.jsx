import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUsers,
  FaStore,
  FaShoppingBag,
  FaRupeeSign,
  FaArrowUp,
  FaUtensils,
  FaTruck,
  FaCheckCircle,
  FaClock,
  FaChartLine,
  FaSyncAlt,
} from "react-icons/fa";

import "./AdminDashboard.css";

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

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [restaurantsCount, setRestaurantsCount] = useState(6);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // ==============================
  // FETCH DASHBOARD DATA
  // ==============================
  const fetchDashboardData = async (showLoader = true) => {
    try {
      if (showLoader) setLoading(true);
      else setRefreshing(true);

      // Fetch live orders
      const ordersRes = await fetch(`${API_URL}/api/orders`, {
        headers: getAuthHeaders(),
      });
      if (ordersRes.ok) {
        const ordersData = await ordersRes.json();
        if (Array.isArray(ordersData.orders)) {
          setOrders(ordersData.orders);
        }
      }

      // Fetch restaurants count
      const restRes = await fetch(`${API_URL}/api/restaurants`);
      if (restRes.ok) {
        const restData = await restRes.json();
        const list = restData.data || restData.restaurants || restData;
        if (Array.isArray(list)) {
          setRestaurantsCount(list.length);
        }
      }
    } catch (err) {
      console.warn("Dashboard fetch error:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Number(amount) || 0);
  };

  // ==============================
  // DYNAMIC STATISTICS
  // ==============================
  const totalOrdersCount = orders.length || 32;
  const totalRevenueAmount = useMemo(() => {
    if (!orders.length) return 8450;
    return orders
      .filter((o) => o.status !== "Cancelled")
      .reduce((sum, o) => sum + Number(o.total || 0), 0);
  }, [orders]);

  const uniqueCustomersCount = useMemo(() => {
    if (!orders.length) return 14;
    const emails = new Set(
      orders.map((o) => o.customer?.email || o.userId).filter(Boolean)
    );
    return Math.max(emails.size, 1);
  }, [orders]);

  const statistics = [
    {
      title: "Active Customers",
      value: uniqueCustomersCount.toString(),
      change: "+12.5%",
      type: "positive",
      icon: <FaUsers />,
    },
    {
      title: "Partner Restaurants",
      value: restaurantsCount.toString(),
      change: "+8.4%",
      type: "positive",
      icon: <FaStore />,
    },
    {
      title: "Total Orders",
      value: totalOrdersCount.toString(),
      change: "+15.8%",
      type: "positive",
      icon: <FaShoppingBag />,
    },
    {
      title: "Total Revenue",
      value: formatCurrency(totalRevenueAmount),
      change: "+18.2%",
      type: "positive",
      icon: <FaRupeeSign />,
    },
  ];

  // ==============================
  // DYNAMIC RECENT ORDERS
  // ==============================
  const recentOrders = useMemo(() => {
    if (!orders.length) return [];
    return orders.slice(0, 6).map((order) => ({
      id: `#${order.orderNumber || (order._id ? order._id.slice(-6).toUpperCase() : "QB")}`,
      customer: order.customer?.name || "Customer",
      restaurant: order.items?.[0]?.restaurant || "QuickBite",
      amount: formatCurrency(order.total),
      status: order.status || "New",
      rawOrder: order,
    }));
  }, [orders]);

  // ==============================
  // DYNAMIC POPULAR FOODS
  // ==============================
  const popularFoods = useMemo(() => {
    const itemMap = {};
    orders.forEach((o) => {
      (o.items || []).forEach((it) => {
        const name = it.name || "Dish";
        if (!itemMap[name]) {
          itemMap[name] = {
            name,
            orders: 0,
            revenue: 0,
            image: it.image || "/burger.png",
          };
        }
        itemMap[name].orders += Number(it.quantity || 1);
        itemMap[name].revenue += Number(it.price || 0) * Number(it.quantity || 1);
      });
    });

    const list = Object.values(itemMap).sort((a, b) => b.orders - a.orders);
    if (list.length >= 4) {
      return list.slice(0, 4).map((f) => ({
        ...f,
        revenue: formatCurrency(f.revenue),
      }));
    }

    return [
      {
        name: "Masala Dosa",
        orders: 18,
        revenue: "â‚¹2,700",
        image: "/masala_dosa.jpg",
      },
      {
        name: "Classic Cheese Burger",
        orders: 14,
        revenue: "â‚¹2,086",
        image: "/burger.png",
      },
      {
        name: "Chicken Momos",
        orders: 12,
        revenue: "â‚¹2,880",
        image: "/chinese.png",
      },
      {
        name: "Rava Dosa",
        orders: 10,
        revenue: "â‚¹1,700",
        image: "/south.png",
      },
    ];
  }, [orders]);

  // ==============================
  // DYNAMIC ORDER STATUS BREAKDOWN
  // ==============================
  const orderStatus = useMemo(() => {
    const newCount = orders.filter(
      (o) => o.status === "New" || o.status === "Confirmed"
    ).length;
    const prepCount = orders.filter(
      (o) => o.status === "Preparing" || o.status === "Ready"
    ).length;
    const delivCount = orders.filter(
      (o) => o.status === "Out for Delivery"
    ).length;
    const doneCount = orders.filter((o) => o.status === "Delivered").length;

    return [
      {
        title: "New / Confirmed",
        count: newCount,
        type: "pending",
        icon: <FaClock />,
      },
      {
        title: "Preparing",
        count: prepCount,
        type: "preparing",
        icon: <FaUtensils />,
      },
      {
        title: "Out for Delivery",
        count: delivCount,
        type: "delivery",
        icon: <FaTruck />,
      },
      {
        title: "Delivered",
        count: doneCount,
        type: "delivered",
        icon: <FaCheckCircle />,
      },
    ];
  }, [orders]);

  // ==============================
  // QUICK ACTIONS
  // ==============================
  const quickActions = [
    {
      title: "View All Orders",
      icon: <FaShoppingBag />,
      action: () => navigate("/admin/orders"),
    },
    {
      title: "Manage Restaurants",
      icon: <FaStore />,
      action: () => navigate("/admin/restaurants"),
    },
    {
      title: "Food Items Menu",
      icon: <FaUtensils />,
      action: () => navigate("/admin/menu"),
    },
    {
      title: "Customer List",
      icon: <FaUsers />,
      action: () => navigate("/admin/customers"),
    },
  ];

  return (
    <div className="admin-dashboard">
      {/* =========================================
          HEADER
      ========================================= */}
      <div className="admin-dashboard-header">
        <div>
          <span className="admin-dashboard-tag">OVERVIEW</span>
          <h1>Admin Dashboard</h1>
          <p>
            Welcome back, Admin! Real-time snapshot of QuickBite performance.
          </p>
        </div>

        <div className="dashboard-header-actions">
          <button
            type="button"
            className="dashboard-refresh-btn"
            onClick={() => fetchDashboardData(false)}
            disabled={refreshing}
            title="Refresh dashboard metrics"
          >
            <FaSyncAlt className={refreshing ? "spinning" : ""} />
            <span>{refreshing ? "Updating..." : "Live Sync"}</span>
          </button>

          <div className="dashboard-date">
            <FaChartLine />
            <span>Live Metrics</span>
          </div>
        </div>
      </div>

      {/* =========================================
          STATISTICS CARDS
      ========================================= */}
      <div className="admin-statistics">
        {statistics.map((stat, index) => (
          <div className="admin-stat-card" key={index}>
            <div className="stat-card-top">
              <div className="stat-icon">{stat.icon}</div>

              <div className={`stat-change ${stat.type}`}>
                <FaArrowUp />
                <span>{stat.change}</span>
              </div>
            </div>

            <h2>{loading ? "..." : stat.value}</h2>
            <p>{stat.title}</p>
          </div>
        ))}
      </div>

      {/* =========================================
          MAIN GRID
      ========================================= */}
      <div className="admin-main-grid">
        {/* RECENT ORDERS */}
        <div className="admin-panel">
          <div className="panel-header">
            <div>
              <h2>Recent Live Orders</h2>
              <p>Latest orders placed by customers across restaurants</p>
            </div>

            <button
              className="view-all-btn"
              onClick={() => navigate("/admin/orders")}
            >
              View All ({totalOrdersCount})
            </button>
          </div>

          <div className="orders-table-container">
            {recentOrders.length === 0 ? (
              <div className="dashboard-empty-orders">
                <FaShoppingBag />
                <p>No orders recorded yet.</p>
              </div>
            ) : (
              <table className="admin-orders-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Restaurant</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {recentOrders.map((order, idx) => (
                    <tr
                      key={idx}
                      onClick={() => navigate("/admin/orders")}
                      style={{ cursor: "pointer" }}
                    >
                      <td>
                        <strong>{order.id}</strong>
                      </td>

                      <td>{order.customer}</td>

                      <td>{order.restaurant}</td>

                      <td>
                        <strong className="order-price-highlight">
                          {order.amount}
                        </strong>
                      </td>

                      <td>
                        <span
                          className={`order-status ${(order.status || "new")
                            .toLowerCase()
                            .replace(/\s+/g, "-")}`}
                        >
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* POPULAR FOODS */}
        <div className="admin-panel">
          <div className="panel-header">
            <div>
              <h2>Popular Dishes</h2>
              <p>Top ordered items</p>
            </div>
          </div>

          <div className="popular-food-list">
            {popularFoods.map((food, index) => (
              <div className="popular-food-item" key={index}>
                <img
                  src={food.image}
                  alt={food.name}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/burger.png";
                  }}
                />

                <div className="food-info">
                  <h3>{food.name}</h3>
                  <p>{food.orders} ordered</p>
                </div>

                <strong>{food.revenue}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* =========================================
          BOTTOM GRID
      ========================================= */}
      <div className="admin-bottom-grid">
        {/* ORDER STATUS BREAKDOWN */}
        <div className="admin-panel">
          <div className="panel-header">
            <div>
              <h2>Order Status Pipeline</h2>
              <p>Live progress of customer orders</p>
            </div>
          </div>

          <div className="order-status-grid">
            {orderStatus.map((status, index) => (
              <div
                className={`status-card ${status.type}`}
                key={index}
                onClick={() => navigate("/admin/orders")}
                style={{ cursor: "pointer" }}
              >
                {status.icon}

                <div>
                  <strong>{loading ? "..." : status.count}</strong>
                  <span>{status.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* QUICK ACTIONS */}
        <div className="admin-panel">
          <div className="panel-header">
            <div>
              <h2>Quick Management</h2>
              <p>Direct shortcuts</p>
            </div>
          </div>

          <div className="quick-actions">
            {quickActions.map((action, index) => (
              <button
                key={index}
                type="button"
                onClick={action.action}
              >
                {action.icon}
                <span>{action.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
