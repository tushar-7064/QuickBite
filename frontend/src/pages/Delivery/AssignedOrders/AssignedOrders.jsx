
import { useState } from "react";
import {
  FaMapMarkerAlt,
  FaPhone,
  FaCheck,
  FaMotorcycle,
} from "react-icons/fa";

import "./AssignedOrders.css";

const AssignedOrders = () => {

  const [orders, setOrders] = useState([
    {
      id: "#ORD2001",
      restaurant: "Food Palace",
      customer: "Rahul Sharma",
      phone: "9876543210",
      address: "Baner, Pune",
      amount: 520,
      status: "Assigned",
    },
    {
      id: "#ORD2002",
      restaurant: "Spice Hub",
      customer: "Priya Patil",
      phone: "9876501234",
      address: "Aundh, Pune",
      amount: 380,
      status: "Picked Up",
    },
    {
      id: "#ORD2003",
      restaurant: "Pizza Corner",
      customer: "Amit Kumar",
      phone: "9988776655",
      address: "Wakad, Pune",
      amount: 690,
      status: "Assigned",
    },
  ]);


  const updateStatus = (id) => {

    setOrders(
      orders.map((order) => {

        if (order.id !== id) {
          return order;
        }

        if (order.status === "Assigned") {
          return {
            ...order,
            status: "Picked Up",
          };
        }

        return {
          ...order,
          status: "Delivered",
        };
      })
    );
  };


  return (
    <div className="assigned-orders-page">

      <div className="assigned-orders-header">

        <div>
          <h1>Assigned Orders</h1>

          <p>
            View and manage your current delivery
            assignments.
          </p>
        </div>

      </div>


      <div className="assigned-orders-list">

        {orders.map((order) => (

          <div
            className="assigned-order-card"
            key={order.id}
          >

            <div className="assigned-order-top">

              <div>
                <span className="assigned-order-id">
                  {order.id}
                </span>

                <h2>{order.restaurant}</h2>
              </div>

              <span
                className={`assigned-status ${order.status
                  .toLowerCase()
                  .replace(" ", "-")}`}
              >
                {order.status}
              </span>

            </div>


            <div className="assigned-order-details">

              <div>
                <span>Customer</span>
                <strong>{order.customer}</strong>
              </div>

              <div>
                <span>Phone</span>

                <strong className="phone-number">
                  <FaPhone />
                  {order.phone}
                </strong>
              </div>

              <div>
                <span>Delivery Address</span>

                <strong className="delivery-address">
                  <FaMapMarkerAlt />
                  {order.address}
                </strong>
              </div>

              <div>
                <span>Order Amount</span>
                <strong>₹{order.amount}</strong>
              </div>

            </div>


            <div className="assigned-order-actions">

              <button className="map-button">
                <FaMapMarkerAlt />
                View Map
              </button>


              <button
                className="delivery-action-button"
                onClick={() =>
                  updateStatus(order.id)
                }
              >

                {order.status === "Assigned" ? (
                  <>
                    <FaMotorcycle />
                    Pick Up Order
                  </>
                ) : (
                  <>
                    <FaCheck />
                    Mark Delivered
                  </>
                )}

              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
};

export default AssignedOrders;

