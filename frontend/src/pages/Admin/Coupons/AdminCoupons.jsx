
import { useState } from "react";
import {
  FaSearch,
  FaPlus,
  FaEdit,
  FaTrash,
  FaTicketAlt,
} from "react-icons/fa";

import "./AdminCoupons.css";

const AdminCoupons = () => {
  const [search, setSearch] = useState("");

  const [coupons, setCoupons] = useState([
    {
      id: 1,
      code: "WELCOME50",
      discount: 50,
      type: "Percentage",
      minOrder: 300,
      usage: 125,
      limit: 500,
      status: "Active",
      expiry: "30 Aug 2026",
    },
    {
      id: 2,
      code: "FOOD20",
      discount: 20,
      type: "Percentage",
      minOrder: 200,
      usage: 240,
      limit: 500,
      status: "Active",
      expiry: "15 Sep 2026",
    },
    {
      id: 3,
      code: "SAVE100",
      discount: 100,
      type: "Fixed",
      minOrder: 500,
      usage: 89,
      limit: 200,
      status: "Active",
      expiry: "20 Aug 2026",
    },
    {
      id: 4,
      code: "OLD50",
      discount: 50,
      type: "Fixed",
      minOrder: 300,
      usage: 200,
      limit: 200,
      status: "Expired",
      expiry: "01 Aug 2026",
    },
  ]);

  const deleteCoupon = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this coupon?"
    );

    if (confirmDelete) {
      setCoupons(
        coupons.filter((coupon) => coupon.id !== id)
      );
    }
  };

  const filteredCoupons = coupons.filter(
    (coupon) =>
      coupon.code
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      coupon.type
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      coupon.status
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  const activeCoupons = coupons.filter(
    (coupon) => coupon.status === "Active"
  ).length;

  const expiredCoupons = coupons.filter(
    (coupon) => coupon.status === "Expired"
  ).length;

  const totalUsage = coupons.reduce(
    (total, coupon) => total + coupon.usage,
    0
  );

  return (
    <div className="admin-coupons-page">

      {/* =========================
          Header
      ========================= */}

      <div className="admin-coupons-header">

        <div>
          <h1>Manage Coupons</h1>

          <p>
            Create and manage discount coupons
            for your customers.
          </p>
        </div>

        <button className="add-coupon-button">
          <FaPlus />
          Add Coupon
        </button>

      </div>


      {/* =========================
          Statistics
      ========================= */}

      <div className="coupon-statistics">

        <div className="coupon-stat-card">

          <div className="coupon-stat-icon">
            <FaTicketAlt />
          </div>

          <div>
            <span>Total Coupons</span>
            <h2>{coupons.length}</h2>
          </div>

        </div>


        <div className="coupon-stat-card">

          <div className="coupon-stat-icon">
            <FaTicketAlt />
          </div>

          <div>
            <span>Active Coupons</span>
            <h2>{activeCoupons}</h2>
          </div>

        </div>


        <div className="coupon-stat-card">

          <div className="coupon-stat-icon">
            <FaTicketAlt />
          </div>

          <div>
            <span>Expired Coupons</span>
            <h2>{expiredCoupons}</h2>
          </div>

        </div>


        <div className="coupon-stat-card">

          <div className="coupon-stat-icon">
            <FaTicketAlt />
          </div>

          <div>
            <span>Total Usage</span>
            <h2>{totalUsage}</h2>
          </div>

        </div>

      </div>


      {/* =========================
          Search
      ========================= */}

      <div className="coupons-search">

        <FaSearch />

        <input
          type="text"
          placeholder="Search coupon code..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>


      {/* =========================
          Coupons Table
      ========================= */}

      <div className="coupons-table-card">

        <div className="coupons-table-wrapper">

          <table>

            <thead>

              <tr>
                <th>ID</th>
                <th>Coupon Code</th>
                <th>Discount</th>
                <th>Min. Order</th>
                <th>Usage</th>
                <th>Expiry</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>

            </thead>

            <tbody>

              {filteredCoupons.length > 0 ? (

                filteredCoupons.map((coupon) => (

                  <tr key={coupon.id}>

                    <td>
                      #{coupon.id}
                    </td>

                    <td>

                      <div className="coupon-code">

                        <FaTicketAlt />

                        <strong>
                          {coupon.code}
                        </strong>

                      </div>

                    </td>

                    <td>

                      <strong>
                        {coupon.type === "Percentage"
                          ? `${coupon.discount}%`
                          : `₹${coupon.discount}`}
                      </strong>

                    </td>

                    <td>
                      ₹{coupon.minOrder}
                    </td>

                    <td>

                      <div className="usage-container">

                        <span>
                          {coupon.usage} /{" "}
                          {coupon.limit}
                        </span>

                        <div className="usage-bar">

                          <div
                            className="usage-progress"
                            style={{
                              width: `${Math.min(
                                (coupon.usage /
                                  coupon.limit) *
                                100,
                                100
                              )}%`,
                            }}
                          />

                        </div>

                      </div>

                    </td>

                    <td>
                      {coupon.expiry}
                    </td>

                    <td>

                      <span
                        className={`coupon-status ${coupon.status.toLowerCase()
                          }`}
                      >
                        {coupon.status}
                      </span>

                    </td>

                    <td>

                      <div className="coupon-actions">

                        <button
                          className="edit-coupon"
                          title="Edit Coupon"
                        >
                          <FaEdit />
                        </button>

                        <button
                          className="delete-coupon"
                          title="Delete Coupon"
                          onClick={() =>
                            deleteCoupon(coupon.id)
                          }
                        >
                          <FaTrash />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan="8"
                    className="no-coupons"
                  >
                    No coupons found.
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default AdminCoupons;

