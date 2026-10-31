
import { useState } from "react";
import {
  FaSearch,
  FaCheckCircle,
  FaRupeeSign,
} from "react-icons/fa";

import "./DeliveryHistory.css";

const DeliveryHistory = () => {

  const [search, setSearch] = useState("");

  const deliveries = [
    {
      id: "#ORD501",
      restaurant: "Food Palace",
      customer: "Rahul Sharma",
      date: "10 Aug 2026",
      amount: 520,
      earnings: 40,
      status: "Delivered",
    },
    {
      id: "#ORD502",
      restaurant: "Spice Hub",
      customer: "Priya Patil",
      date: "10 Aug 2026",
      amount: 380,
      earnings: 35,
      status: "Delivered",
    },
    {
      id: "#ORD503",
      restaurant: "Pizza Corner",
      customer: "Amit Kumar",
      date: "09 Aug 2026",
      amount: 690,
      earnings: 50,
      status: "Delivered",
    },
    {
      id: "#ORD504",
      restaurant: "Burger House",
      customer: "Sneha Joshi",
      date: "09 Aug 2026",
      amount: 450,
      earnings: 40,
      status: "Delivered",
    },
  ];


  const filteredDeliveries =
    deliveries.filter((delivery) =>
      delivery.id
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      delivery.customer
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      delivery.restaurant
        .toLowerCase()
        .includes(search.toLowerCase())
    );


  return (
    <div className="delivery-history-page">

      <div className="delivery-history-header">

        <div>
          <h1>Delivery History</h1>

          <p>
            View your completed delivery history
            and earnings.
          </p>
        </div>

      </div>


      {/* Summary */}

      <div className="delivery-history-summary">

        <div className="history-summary-card">

          <FaCheckCircle />

          <div>
            <span>Total Deliveries</span>
            <h2>1,245</h2>
          </div>

        </div>


        <div className="history-summary-card">

          <FaRupeeSign />

          <div>
            <span>Total Earnings</span>
            <h2>₹62,450</h2>
          </div>

        </div>

      </div>


      {/* Search */}

      <div className="delivery-history-search">

        <FaSearch />

        <input
          type="text"
          placeholder="Search order, customer or restaurant..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>


      {/* Table */}

      <div className="delivery-history-card">

        <div className="delivery-history-table">

          <table>

            <thead>
              <tr>
                <th>Order</th>
                <th>Restaurant</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Order Amount</th>
                <th>Your Earnings</th>
                <th>Status</th>
              </tr>
            </thead>


            <tbody>

              {filteredDeliveries.map(
                (delivery) => (

                  <tr key={delivery.id}>

                    <td>
                      <strong>
                        {delivery.id}
                      </strong>
                    </td>

                    <td>
                      {delivery.restaurant}
                    </td>

                    <td>
                      {delivery.customer}
                    </td>

                    <td>
                      {delivery.date}
                    </td>

                    <td>
                      ₹{delivery.amount}
                    </td>

                    <td>
                      <strong className="history-earning">
                        ₹{delivery.earnings}
                      </strong>
                    </td>

                    <td>
                      <span className="history-delivered">
                        Delivered
                      </span>
                    </td>

                  </tr>

                )
              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default DeliveryHistory;

