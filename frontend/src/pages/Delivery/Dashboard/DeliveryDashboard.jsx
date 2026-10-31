
import {
  FaMotorcycle,
  FaShoppingBag,
  FaRupeeSign,
  FaCheckCircle,
  FaMapMarkerAlt,
} from "react-icons/fa";

import "./DeliveryDashboard.css";

const DeliveryDashboard = () => {
  const todayOrders = [
    {
      id: "#ORD1001",
      restaurant: "Food Palace",
      customer: "Rahul Sharma",
      address: "Baner, Pune",
      amount: 520,
      status: "Picked Up",
    },
    {
      id: "#ORD1002",
      restaurant: "Spice Hub",
      customer: "Priya Patil",
      address: "Aundh, Pune",
      amount: 380,
      status: "Delivered",
    },
    {
      id: "#ORD1003",
      restaurant: "Pizza Corner",
      customer: "Amit Kumar",
      address: "Wakad, Pune",
      amount: 690,
      status: "Assigned",
    },
  ];

  return (
    <div className="delivery-dashboard">

      {/* Header */}

      <div className="delivery-dashboard-header">
        <div>
          <h1>Delivery Dashboard</h1>

          <p>
            Welcome back! Manage your deliveries
            and track today's performance.
          </p>
        </div>

        <div className="delivery-online">
          <span></span>
          Online
        </div>
      </div>


      {/* Statistics */}

      <div className="delivery-stats">

        <div className="delivery-stat-card">

          <div className="delivery-stat-icon">
            <FaShoppingBag />
          </div>

          <div>
            <span>Today's Deliveries</span>
            <h2>18</h2>
          </div>

        </div>


        <div className="delivery-stat-card">

          <div className="delivery-stat-icon">
            <FaCheckCircle />
          </div>

          <div>
            <span>Completed</span>
            <h2>14</h2>
          </div>

        </div>


        <div className="delivery-stat-card">

          <div className="delivery-stat-icon">
            <FaMotorcycle />
          </div>

          <div>
            <span>Active Orders</span>
            <h2>4</h2>
          </div>

        </div>


        <div className="delivery-stat-card">

          <div className="delivery-stat-icon">
            <FaRupeeSign />
          </div>

          <div>
            <span>Today's Earnings</span>
            <h2>₹1,850</h2>
          </div>

        </div>

      </div>


      {/* Main Content */}

      <div className="delivery-dashboard-content">

        <div className="delivery-orders-card">

          <div className="delivery-card-header">
            <div>
              <h2>Today's Deliveries</h2>
              <p>Your recent delivery assignments</p>
            </div>

            <button>
              View All
            </button>
          </div>


          <div className="delivery-table-wrapper">

            <table>

              <thead>
                <tr>
                  <th>Order</th>
                  <th>Restaurant</th>
                  <th>Customer</th>
                  <th>Location</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>


              <tbody>

                {todayOrders.map((order) => (

                  <tr key={order.id}>

                    <td>
                      <strong>{order.id}</strong>
                    </td>

                    <td>
                      {order.restaurant}
                    </td>

                    <td>
                      {order.customer}
                    </td>

                    <td>
                      <div className="delivery-location">
                        <FaMapMarkerAlt />
                        {order.address}
                      </div>
                    </td>

                    <td>
                      ₹{order.amount}
                    </td>

                    <td>
                      <span
                        className={`delivery-status ${order.status
                          .toLowerCase()
                          .replace(" ", "-")}`}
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


        {/* Quick Information */}

        <div className="delivery-info-card">

          <h2>Delivery Information</h2>

          <div className="delivery-info-item">
            <span>Vehicle</span>
            <strong>Bike</strong>
          </div>

          <div className="delivery-info-item">
            <span>Vehicle Number</span>
            <strong>MH 12 AB 1234</strong>
          </div>

          <div className="delivery-info-item">
            <span>Working Hours</span>
            <strong>10:00 AM - 10:00 PM</strong>
          </div>

          <div className="delivery-info-item">
            <span>Rating</span>
            <strong>4.9 ⭐</strong>
          </div>

          <div className="delivery-info-item">
            <span>Total Deliveries</span>
            <strong>1,245</strong>
          </div>

        </div>

      </div>

    </div>
  );
};

export default DeliveryDashboard;

