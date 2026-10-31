
import { useState } from "react";
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaSearch,
  FaUtensils,
} from "react-icons/fa";

import "./ManageFood.css";

const ManageFood = () => {

  const [search, setSearch] = useState("");

  const [foods, setFoods] = useState([
    {
      id: 1,
      name: "Margherita Pizza",
      category: "Pizza",
      price: 399,
      orders: 245,
      status: "Available",
    },
    {
      id: 2,
      name: "Chicken Biryani",
      category: "Biryani",
      price: 299,
      orders: 420,
      status: "Available",
    },
    {
      id: 3,
      name: "Veg Burger",
      category: "Burger",
      price: 199,
      orders: 185,
      status: "Available",
    },
    {
      id: 4,
      name: "Pasta Alfredo",
      category: "Italian",
      price: 349,
      orders: 120,
      status: "Unavailable",
    },
    {
      id: 5,
      name: "Cold Coffee",
      category: "Beverages",
      price: 149,
      orders: 95,
      status: "Available",
    },
  ]);


  const filteredFoods = foods.filter((food) =>
    food.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );


  const deleteFood = (id) => {

    if (!window.confirm("Delete this food item?")) {
      return;
    }

    setFoods(
      foods.filter((food) => food.id !== id)
    );
  };


  const toggleAvailability = (id) => {

    setFoods(
      foods.map((food) =>
        food.id === id
          ? {
            ...food,
            status:
              food.status === "Available"
                ? "Unavailable"
                : "Available",
          }
          : food
      )
    );
  };


  return (
    <div className="manage-food-page">

      <div className="manage-food-header">

        <div>
          <h1>Manage Food</h1>

          <p>
            Manage your restaurant menu and
            food availability.
          </p>
        </div>

        <button className="add-food-button">
          <FaPlus />
          Add Food
        </button>

      </div>


      {/* Search */}

      <div className="manage-food-search">

        <FaSearch />

        <input
          type="text"
          placeholder="Search food..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>


      {/* Food Table */}

      <div className="manage-food-card">

        <div className="manage-food-table">

          <table>

            <thead>
              <tr>
                <th>Food</th>
                <th>Category</th>
                <th>Price</th>
                <th>Total Orders</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>


            <tbody>

              {filteredFoods.map((food) => (

                <tr key={food.id}>

                  <td>

                    <div className="food-name">

                      <div className="food-icon">
                        <FaUtensils />
                      </div>

                      <strong>
                        {food.name}
                      </strong>

                    </div>

                  </td>


                  <td>
                    {food.category}
                  </td>


                  <td>
                    <strong>
                      ₹{food.price}
                    </strong>
                  </td>


                  <td>
                    {food.orders}
                  </td>


                  <td>

                    <button
                      className={`food-status ${food.status ===
                        "Available"
                        ? "available"
                        : "unavailable"
                        }`}
                      onClick={() =>
                        toggleAvailability(
                          food.id
                        )
                      }
                    >
                      {food.status}
                    </button>

                  </td>


                  <td>

                    <div className="food-actions">

                      <button className="food-edit">
                        <FaEdit />
                      </button>

                      <button
                        className="food-delete"
                        onClick={() =>
                          deleteFood(food.id)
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

      </div>

    </div>
  );
};

export default ManageFood;

