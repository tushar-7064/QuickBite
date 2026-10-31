
import { useState } from "react";
import {
  FaSearch,
  FaEdit,
  FaTrash,
  FaPlus,
  FaEye,
} from "react-icons/fa";

import "./AdminFoods.css";
import "../Foods/AdminFoods.css";

const AdminFoods = () => {
  const [search, setSearch] = useState("");

  const [foods, setFoods] = useState([
    {
      id: 1,
      name: "Chicken Biryani",
      restaurant: "Food Palace",
      category: "Biryani",
      price: 250,
      stock: 25,
      status: "Available",
    },
    {
      id: 2,
      name: "Margherita Pizza",
      restaurant: "Pizza House",
      category: "Pizza",
      price: 299,
      stock: 15,
      status: "Available",
    },
    {
      id: 3,
      name: "Veg Burger",
      restaurant: "Burger Point",
      category: "Burger",
      price: 149,
      stock: 0,
      status: "Out of Stock",
    },
    {
      id: 4,
      name: "Paneer Tikka",
      restaurant: "Spice Garden",
      category: "Indian",
      price: 220,
      stock: 20,
      status: "Available",
    },
  ]);

  const deleteFood = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this food?"
    );

    if (confirmDelete) {
      setFoods(
        foods.filter((food) => food.id !== id)
      );
    }
  };

  const filteredFoods = foods.filter(
    (food) =>
      food.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      food.restaurant
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      food.category
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className="admin-foods-page">

      {/* Header */}

      <div className="admin-foods-header">

        <div>
          <h1>Manage Foods</h1>

          <p>
            Add, edit and manage food items
            available on the platform.
          </p>
        </div>

        <button className="add-food-button">
          <FaPlus />
          Add Food
        </button>

      </div>


      {/* Statistics */}

      <div className="food-statistics">

        <div className="food-stat-card">
          <span>Total Foods</span>
          <h2>{foods.length}</h2>
        </div>

        <div className="food-stat-card">
          <span>Available</span>
          <h2>
            {
              foods.filter(
                (food) =>
                  food.status === "Available"
              ).length
            }
          </h2>
        </div>

        <div className="food-stat-card">
          <span>Out of Stock</span>
          <h2>
            {
              foods.filter(
                (food) =>
                  food.status === "Out of Stock"
              ).length
            }
          </h2>
        </div>

        <div className="food-stat-card">
          <span>Total Value</span>
          <h2>
            ₹
            {foods
              .reduce(
                (total, food) =>
                  total + food.price,
                0
              )}
          </h2>
        </div>

      </div>


      {/* Search */}

      <div className="foods-search">

        <FaSearch />

        <input
          type="text"
          placeholder="Search food, restaurant or category..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>


      {/* Food Table */}

      <div className="foods-table-card">

        <div className="foods-table-wrapper">

          <table>

            <thead>

              <tr>
                <th>ID</th>
                <th>Food Name</th>
                <th>Restaurant</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>

            </thead>

            <tbody>

              {filteredFoods.length > 0 ? (

                filteredFoods.map((food) => (

                  <tr key={food.id}>

                    <td>
                      #{food.id}
                    </td>

                    <td>
                      <strong>
                        {food.name}
                      </strong>
                    </td>

                    <td>
                      {food.restaurant}
                    </td>

                    <td>

                      <span className="food-category">
                        {food.category}
                      </span>

                    </td>

                    <td>
                      ₹{food.price}
                    </td>

                    <td>
                      {food.stock}
                    </td>

                    <td>

                      <span
                        className={`food-status ${food.status ===
                          "Available"
                          ? "available"
                          : "out-of-stock"
                          }`}
                      >
                        {food.status}
                      </span>

                    </td>

                    <td>

                      <div className="food-actions">

                        <button
                          className="view-food"
                          title="View Food"
                        >
                          <FaEye />
                        </button>

                        <button
                          className="edit-food"
                          title="Edit Food"
                        >
                          <FaEdit />
                        </button>

                        <button
                          className="delete-food"
                          title="Delete Food"
                          onClick={() =>
                            deleteFood(food.id)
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
                    className="no-foods"
                  >
                    No food items found.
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

export default AdminFoods;

