
import { useState } from "react";
import {
  FaSearch,
  FaEye,
  FaCheck,
  FaTimes,
} from "react-icons/fa";

import "./RestaurantOrders.css";

const RestaurantOrders = () => {

  const [search, setSearch] = useState("");

  const [orders, setOrders] = useState([
    {
      id: "#ORD1001",
      customer: "Rahul Sharma",
      items: "Margherita Pizza x2",
      amount: 798,
      status: "Pending",
      time: "10:30 AM",
    },
    {
      id: "#ORD1002",
      customer: "Priya Patil",
      items: "Veg Burger x2",
      amount: 398,
      status: "Preparing",
      time: "10:45 AM",
    },
    {
      id: "#ORD1003",
      customer: "Amit Kumar",
      items: "Chicken Biryani x1",
      amount: 299,
      status: "Ready",
      time: "11:00 AM",
    },
    {
      id: "#ORD1004",
      customer: "Sneha Joshi",
      items: "Pasta Alfredo x2",
      amount: 698,
      status: "Delivered",
      time: "11:20 AM",
    },
  ]);


  const filteredOrders = orders.filter(
    (order) =>
      order.id
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      order.customer
        .toLowerCase()
        .includes(search.toLowerCase())
  );


  const updateStatus = (id, status) => {

    setOrders(
      orders.map((order) =>
        order.id === id
          ? { ...order, status }
          : order
      )
    );
  };


  return (
    <div className="restaurant-orders-page">

      <div className="restaurant-orders-header">

        <div>
          <h1>Restaurant Orders</h1>

          <p>
            Manage and process customer orders.
          </p>
        </div>

      </div>


      {/* Search */}

      <div className="restaurant-orders-search">

        <FaSearch />

        <input
          type="text"
          placeholder="Search order or customer..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>


      {/* Orders */}

      <div className="restaurant-orders-card">

        <div className="restaurant-orders-table">

          <table>

            <thead>

              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Amount</th>
                <th>Time</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>

            </thead>


            <tbody>

              {filteredOrders.map((order) => (

                <tr key={order.id}>

                  <td>
                    <strong>
                      {order.id}
                    </strong>
                  </td>

                  <td>
                    {order.customer}
                  </td>

                  <td>
                    {order.items}
                  </td>

                  <td>
                    <strong>
                      ₹{order.amount}
                    </strong>
                  </td>

                  <td>
                    {order.time}
                  </td>

                  <td>

                    <span
                      className={`restaurant-status ${order.status.toLowerCase()}`}
                    >
                      {order.status}
                    </span>

                  </td>

                  <td>

                    <div className="restaurant-order-actions">

                      <button
                        className="view-order"
                        title="View Order"
                      >
                        <FaEye />
                      </button>


                      {order.status ===
                        "Pending" && (

                          <button
                            className="accept-order"
                            title="Accept Order"
                            onClick={() =>
                              updateStatus(
                                order.id,
                                "Preparing"
                              )
                            }
                          >
                            <FaCheck />
                          </button>

                        )}


                      {order.status ===
                        "Preparing" && (

                          <button
                            className="ready-order"
                            title="Mark Ready"
                            onClick={() =>
                              updateStatus(
                                order.id,
                                "Ready"
                              )
                            }
                          >
                            <FaCheck />
                          </button>

                        )}


                      {order.status !==
                        "Delivered" && (
                          <button
                            className="cancel-order"
                            title="Cancel Order"
                            onClick={() =>
                              updateStatus(
                                order.id,
                                "Cancelled"
                              )
                            }
                          >
                            <FaTimes />
                          </button>
                        )}

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default RestaurantOrders;

