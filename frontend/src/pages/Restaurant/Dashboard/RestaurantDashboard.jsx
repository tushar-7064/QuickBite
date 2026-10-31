
import {
  FaShoppingBag,
  FaRupeeSign,
  FaUtensils,
  FaStar,
  FaArrowUp,
} from "react-icons/fa";

import "./RestaurantDashboard.css";

const RestaurantDashboard = () => {
  const recentOrders = [
    {
      id: "#ORD1001",
      customer: "Rahul Sharma",
      food: "Margherita Pizza",
      amount: 499,
      status: "Delivered",
    },
    {
      id: "#ORD1002",
      customer: "Priya Patil",
      food: "Veg Burger",
      amount: 299,
      status: "Preparing",
    },
    {
      id: "#ORD1003",
      customer: "Amit Kumar",
      food: "Chicken Biryani",
      amount: 399,
      status: "Pending",
    },
    {
      id: "#ORD1004",
      customer: "Sneha Joshi",
      food: "Pasta Alfredo",
      amount: 449,
      status: "Delivered",
    },
  ];

  return (
    <div className="restaurant-dashboard">

      <div className="restaurant-dashboard-header">
        <div>
          <h1>Restaurant Dashboard</h1>
          <p>
            Welcome back! Here's what's happening
            with your restaurant today.
          </p>
        </div>

        <div className="restaurant-date">
          Today, August 10, 2026
        </div>
      </div>


      {/* Statistics */}

      <div className="restaurant-stats">

        <div className="restaurant-stat-card">
          <div className="restaurant-stat-icon orders">
            <FaShoppingBag />
          </div>

          <div>
            <span>Total Orders</span>
            <h2>1,248</h2>

            <p className="restaurant-positive">
              <FaArrowUp /> 12.5%
            </p>
          </div>
        </div>


        <div className="restaurant-stat-card">
          <div className="restaurant-stat-icon revenue">
            <FaRupeeSign />
          </div>

          <div>
            <span>Total Revenue</span>
            <h2>₹2,45,800</h2>

            <p className="restaurant-positive">
              <FaArrowUp /> 18.2%
            </p>
          </div>
        </div>


        <div className="restaurant-stat-card">
          <div className="restaurant-stat-icon food">
            <FaUtensils />
          </div>

          <div>
            <span>Food Items</span>
            <h2>86</h2>

            <p className="restaurant-positive">
              <FaArrowUp /> 5 new
            </p>
          </div>
        </div>


        <div className="restaurant-stat-card">
          <div className="restaurant-stat-icon rating">
            <FaStar />
          </div>

          <div>
            <span>Restaurant Rating</span>
            <h2>4.8</h2>

            <p className="restaurant-positive">
              <FaArrowUp /> 0.2
            </p>
          </div>
        </div>

      </div>


      {/* Content */}

      <div className="restaurant-dashboard-grid">

        {/* Recent Orders */}

        <div className="restaurant-dashboard-card">

          <div className="restaurant-card-header">
            <div>
              <h2>Recent Orders</h2>
              <p>Latest orders from customers</p>
            </div>

            <button>
              View All
            </button>
          </div>


          <div className="restaurant-orders-table">

            <table>

              <thead>
                <tr>
                  <th>Order</th>
                  <th>Customer</th>
                  <th>Food</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>

                {recentOrders.map((order) => (

                  <tr key={order.id}>

                    <td>
                      <strong>{order.id}</strong>
                    </td>

                    <td>{order.customer}</td>

                    <td>{order.food}</td>

                    <td>
                      ₹{order.amount}
                    </td>

                    <td>
                      <span
                        className={`restaurant-order-status ${order.status.toLowerCase()}`}
                      >
                        {order.status}
                      </span>
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>


        {/* Restaurant Information */}

        <div className="restaurant-dashboard-card">

          <div className="restaurant-card-header">
            <div>
              <h2>Restaurant Status</h2>
              <p>Current restaurant information</p>
            </div>
          </div>


          <div className="restaurant-status-box">

            <div className="restaurant-online-status">
              <span className="online-dot"></span>

              <div>
                <strong>Restaurant Online</strong>
                <p>Accepting orders</p>
              </div>
            </div>


            <div className="restaurant-info-row">
              <span>Opening Time</span>
              <strong>10:00 AM</strong>
            </div>

            <div className="restaurant-info-row">
              <span>Closing Time</span>
              <strong>11:00 PM</strong>
            </div>

            <div className="restaurant-info-row">
              <span>Today's Orders</span>
              <strong>128</strong>
            </div>

            <div className="restaurant-info-row">
              <span>Today's Revenue</span>
              <strong>₹24,850</strong>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default RestaurantDashboard;

