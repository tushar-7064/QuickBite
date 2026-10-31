import { useEffect, useMemo, useState } from "react";
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaSearch,
  FaUtensils,
  FaStar,
  FaStore,
  FaTimes,
} from "react-icons/fa";

import "../Foods/AdminFoods.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

// =====================================================
// CATEGORY â†’ SUBCATEGORY
// =====================================================

const CATEGORY_MAP = {
  Beverages: [
    "Coffee",
    "Tea",
    "Juices",
    "Shakes",
    "Smoothies",
  ],

  Chinese: [
    "Main Course",
    "Rice",
    "Soups",
    "Starters",
    "Noodles & Rice",
  ],

  Indian: [
    "Main Course",
    "Biryani",
    "Rice",
    "Starters",
    "Mughlai",
    "North Indian",
    "Punjabi",
    "Chinese",
  ],

  Italian: [
    "Pizza",
    "Pasta",
    "Main Course",
    "Starters",
  ],

  "Fast Food": [
    "Burgers",
    "Sandwich",
    "Fries",
    "Wraps",
  ],

  "South Indian": [
    "Dosa",
    "Idli",
    "Vada",
    "Uttapam",
    "Dosa & Idli",
  ],

  Healthy: [
    "Salads",
    "Vegetarian",
    "Healthy Meals",
  ],

  Cafe: [
    "Coffee",
    "Tea",
    "Continental",
    "Desserts",
    "Coffee & Continental",
  ],
};

// =====================================================
// EXISTING FOOD DATA FALLBACK
// =====================================================
// Used only when old database records have:
// 1. Deleted restaurant reference
// 2. Missing subcategory
//
// New food items will use actual database values.
// =====================================================

const FOOD_DATA_FIX = {
  "Cold Coffee": {
    restaurant: "Cafe Mocha",
    category: "Beverages",
    subcategory: "Coffee",
  },

  "Filter Coffee": {
    restaurant: "South Indian House",
    category: "Beverages",
    subcategory: "Coffee",
  },

  "Green Smoothie": {
    restaurant: "Green Leaf",
    category: "Beverages",
    subcategory: "Smoothies",
  },

  "Mango Smoothie": {
    restaurant: "Green Leaf",
    category: "Beverages",
    subcategory: "Smoothies",
  },

  Mocha: {
    restaurant: "Cafe Mocha",
    category: "Beverages",
    subcategory: "Coffee",
  },
};

// =====================================================
// EMPTY FORM
// =====================================================

const EMPTY_FORM = {
  restaurant: "",
  name: "",
  image: "",
  description: "",
  category: "",
  subcategory: "",
  price: "",
  rating: "",
  isVeg: false,
  status: "Available",
  isAvailable: true,
};

// =====================================================
// COMPONENT
// =====================================================

const AdminFoodItems = () => {
  const [foodItems, setFoodItems] = useState([]);
  const [restaurants, setRestaurants] = useState([]);

  const [search, setSearch] = useState("");
  const [restaurantFilter, setRestaurantFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [subcategoryFilter, setSubcategoryFilter] =
    useState("All");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editingFood, setEditingFood] = useState(null);

  const [form, setForm] = useState(EMPTY_FORM);

  // ===================================================
  // GET RESTAURANT NAME
  // ===================================================

  const getRestaurantName = (food) => {
    const fallback = FOOD_DATA_FIX[food.name];

    if (food.restaurant?.name) {
      return food.restaurant.name;
    }

    if (food.restaurantName) {
      return food.restaurantName;
    }

    if (fallback?.restaurant) {
      return fallback.restaurant;
    }

    return "Unknown Restaurant";
  };

  // ===================================================
  // GET RESTAURANT ID
  // ===================================================

  const getRestaurantId = (food) => {
    if (food.restaurant?._id) {
      return String(food.restaurant._id);
    }

    if (
      typeof food.restaurant === "string" &&
      food.restaurant
    ) {
      return String(food.restaurant);
    }

    return "";
  };

  // ===================================================
  // GET CATEGORY
  // ===================================================

  const getFoodCategory = (food) => {
    const fallback = FOOD_DATA_FIX[food.name];

    if (food.category) {
      return food.category;
    }

    if (food.restaurantCategory) {
      return food.restaurantCategory;
    }

    if (fallback?.category) {
      return fallback.category;
    }

    return "Other";
  };

  // ===================================================
  // GET SUBCATEGORY
  // ===================================================

  const getFoodSubcategory = (food) => {
    const fallback = FOOD_DATA_FIX[food.name];

    if (food.subcategory) {
      return food.subcategory;
    }

    if (fallback?.subcategory) {
      return fallback.subcategory;
    }

    return "Other";
  };

  // ===================================================
  // FETCH FOOD ITEMS
  // ===================================================

  const fetchFoodItems = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/api/food`
      );

      if (!response.ok) {
        throw new Error(
          "Failed to fetch food items"
        );
      }

      const data = await response.json();

      let items = [];

      if (Array.isArray(data)) {
        items = data;
      } else if (Array.isArray(data.foodItems)) {
        items = data.foodItems;
      } else if (Array.isArray(data.data)) {
        items = data.data;
      }

      setFoodItems(items);
    } catch (err) {
      console.error(
        "Fetch food error:",
        err
      );

      setError(
        "Unable to load food items. Please check backend."
      );
    } finally {
      setLoading(false);
    }
  };

  // ===================================================
  // FETCH RESTAURANTS
  // ===================================================

  const fetchRestaurants = async () => {
    try {
      const response = await fetch(
        `${API_URL}/api/restaurants`
      );

      if (!response.ok) {
        throw new Error(
          "Failed to fetch restaurants"
        );
      }

      const data = await response.json();

      let restaurantList = [];

      if (Array.isArray(data)) {
        restaurantList = data;
      } else if (
        Array.isArray(data.restaurants)
      ) {
        restaurantList = data.restaurants;
      } else if (
        Array.isArray(data.data)
      ) {
        restaurantList = data.data;
      }

      setRestaurants(restaurantList);
    } catch (err) {
      console.error(
        "Fetch restaurants error:",
        err
      );
    }
  };

  // ===================================================
  // LOAD DATA
  // ===================================================

  useEffect(() => {
    fetchFoodItems();
    fetchRestaurants();
  }, []);

  // ===================================================
  // CATEGORY LIST
  // ===================================================

  const categories = useMemo(() => {
    const categorySet = new Set(
      Object.keys(CATEGORY_MAP)
    );

    foodItems.forEach((food) => {
      const category = getFoodCategory(food);

      if (category && category !== "Other") {
        categorySet.add(category);
      }
    });

    return Array.from(categorySet).sort();
  }, [foodItems]);

  // ===================================================
  // SUBCATEGORY FILTER LIST
  // ===================================================

  const filterSubcategories = useMemo(() => {
    if (categoryFilter === "All") {
      return [];
    }

    const subcategorySet = new Set(
      CATEGORY_MAP[categoryFilter] || []
    );

    foodItems.forEach((food) => {
      const category = getFoodCategory(food);
      const subcategory =
        getFoodSubcategory(food);

      if (
        category === categoryFilter &&
        subcategory &&
        subcategory !== "Other"
      ) {
        subcategorySet.add(subcategory);
      }
    });

    return Array.from(subcategorySet).sort();
  }, [categoryFilter, foodItems]);

  // ===================================================
  // FORM SUBCATEGORIES
  // ===================================================

  const formSubcategories = useMemo(() => {
    if (!form.category) {
      return [];
    }

    return CATEGORY_MAP[form.category] || [];
  }, [form.category]);

  // ===================================================
  // FILTER FOOD
  // ===================================================

  const filteredFoodItems = useMemo(() => {
    return foodItems.filter((food) => {
      const restaurantName =
        getRestaurantName(food);

      const restaurantId =
        getRestaurantId(food);

      const category =
        getFoodCategory(food);

      const subcategory =
        getFoodSubcategory(food);

      const searchText = `
        ${food.name || ""}
        ${category}
        ${subcategory}
        ${restaurantName}
        ${food.description || ""}
      `.toLowerCase();

      const matchesSearch =
        searchText.includes(
          search.toLowerCase().trim()
        );

      const matchesRestaurant =
        restaurantFilter === "All" ||
        restaurantId ===
          String(restaurantFilter) ||
        restaurantName ===
          restaurantFilter;

      const matchesCategory =
        categoryFilter === "All" ||
        category === categoryFilter;

      const matchesSubcategory =
        subcategoryFilter === "All" ||
        subcategory === subcategoryFilter;

      return (
        matchesSearch &&
        matchesRestaurant &&
        matchesCategory &&
        matchesSubcategory
      );
    });
  }, [
    foodItems,
    search,
    restaurantFilter,
    categoryFilter,
    subcategoryFilter,
  ]);

  // ===================================================
  // OPEN ADD MODAL
  // ===================================================

  const openAddModal = () => {
    setEditingFood(null);

    setForm({
      ...EMPTY_FORM,

      restaurant:
        restaurants.length > 0
          ? restaurants[0]._id
          : "",
    });

    setShowModal(true);
    setError("");
  };

  // ===================================================
  // OPEN EDIT MODAL
  // ===================================================

  const openEditModal = (food) => {
    setEditingFood(food);

    const fallback =
      FOOD_DATA_FIX[food.name] || {};

    let restaurantId =
      food.restaurant?._id ||
      food.restaurant ||
      "";

    // Try finding restaurant by fallback name
    if (
      !restaurantId &&
      fallback.restaurant
    ) {
      const matchingRestaurant =
        restaurants.find(
          (restaurant) =>
            restaurant.name?.toLowerCase() ===
            fallback.restaurant.toLowerCase()
        );

      if (matchingRestaurant) {
        restaurantId =
          matchingRestaurant._id;
      }
    }

    setForm({
      restaurant: restaurantId,

      name: food.name || "",

      image: food.image || "",

      description:
        food.description || "",

      category:
        food.category ||
        fallback.category ||
        "",

      subcategory:
        food.subcategory ||
        fallback.subcategory ||
        "",

      price: food.price ?? "",

      rating: food.rating ?? "",

      isVeg: Boolean(food.isVeg),

      status:
        food.status || "Available",

      isAvailable:
        food.isAvailable !== false,
    });

    setShowModal(true);
    setError("");
  };

  // ===================================================
  // HANDLE FORM CHANGE
  // ===================================================

  const handleChange = (e) => {
    const {
      name,
      value,
      type,
      checked,
    } = e.target;

    if (name === "category") {
      setForm((previous) => ({
        ...previous,
        category: value,
        subcategory: "",
      }));

      return;
    }

    setForm((previous) => ({
      ...previous,

      [name]:
        type === "checkbox"
          ? checked
          : value,
    }));
  };

  // ===================================================
  // SAVE FOOD
  // ===================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.restaurant) {
      alert(
        "Please select a restaurant."
      );
      return;
    }

    if (!form.name.trim()) {
      alert(
        "Please enter food name."
      );
      return;
    }

    if (!form.category) {
      alert(
        "Please select a category."
      );
      return;
    }

    if (!form.subcategory) {
      alert(
        "Please select a subcategory."
      );
      return;
    }

    if (
      form.price === "" ||
      Number(form.price) < 0
    ) {
      alert(
        "Please enter a valid price."
      );
      return;
    }

    try {
      setSaving(true);
      setError("");

      const payload = {
        restaurant:
          form.restaurant,

        name:
          form.name.trim(),

        image:
          form.image.trim(),

        description:
          form.description.trim(),

        category:
          form.category,

        subcategory:
          form.subcategory,

        price:
          Number(form.price),

        rating:
          form.rating === ""
            ? 0
            : Number(form.rating),

        isVeg:
          Boolean(form.isVeg),

        status:
          form.status,

        isAvailable:
          form.status ===
          "Available",
      };

      const url = editingFood
        ? `${API_URL}/api/food/${editingFood._id}`
        : `${API_URL}/api/food`;

      const method = editingFood
        ? "PUT"
        : "POST";

      const response = await fetch(
        url,
        {
          method,

          headers: {
            "Content-Type":
              "application/json",
          },

          body:
            JSON.stringify(payload),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data?.message ||
            data?.error ||
            "Failed to save food item"
        );
      }

      alert(
        editingFood
          ? "Food item updated successfully!"
          : "Food item added successfully!"
      );

      setShowModal(false);
      setEditingFood(null);
      setForm(EMPTY_FORM);

      await fetchFoodItems();
    } catch (err) {
      console.error(
        "Save food error:",
        err
      );

      setError(
        err.message ||
          "Unable to save food item."
      );
    } finally {
      setSaving(false);
    }
  };

  // ===================================================
  // DELETE FOOD
  // ===================================================

  const handleDelete = async (id) => {
    const confirmed =
      window.confirm(
        "Are you sure you want to delete this food item?"
      );

    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/api/food/${id}`,
        {
          method: "DELETE",
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data?.message ||
            data?.error ||
            "Failed to delete food item"
        );
      }

      alert(
        "Food item deleted successfully!"
      );

      await fetchFoodItems();
    } catch (err) {
      console.error(
        "Delete food error:",
        err
      );

      alert(
        err.message ||
          "Unable to delete food item."
      );
    }
  };

  // ===================================================
  // CLOSE MODAL
  // ===================================================

  const closeModal = () => {
    if (saving) {
      return;
    }

    setShowModal(false);
    setEditingFood(null);
    setForm(EMPTY_FORM);
  };

  // ===================================================
  // IMAGE FALLBACK
  // ===================================================

  const getFoodImage = (image) => {
    if (
      !image ||
      !image.trim()
    ) {
      return "/images/food/default-food.jpg";
    }

    return image;
  };

  // ===================================================
  // RENDER
  // ===================================================

  return (
    <div className="admin-food-items-page">

      {/* ================================================
          HEADER
      ================================================ */}

      <div className="admin-food-page-top">

        <div>
          <span className="admin-food-label">
            MENU MANAGEMENT
          </span>

          <h1>Food Items</h1>

          <p>
            Manage all food items available
            across QuickBite restaurants.
          </p>
        </div>

        <button
          type="button"
          className="admin-food-primary-btn"
          onClick={openAddModal}
        >
          <FaPlus />
          Add Food Item
        </button>

      </div>

      {/* ================================================
          ERROR
      ================================================ */}

      {error && (
        <div className="admin-food-error">
          {error}
        </div>
      )}

      {/* ================================================
          TOOLBAR
      ================================================ */}

      <div className="admin-food-toolbar">

        {/* SEARCH */}

        <div className="admin-food-search">

          <FaSearch />

          <input
            type="text"
            placeholder="Search food, category or restaurant..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />

        </div>

        {/* RESTAURANT FILTER */}

        <select
          value={restaurantFilter}
          onChange={(e) => {
            setRestaurantFilter(
              e.target.value
            );
          }}
        >

          <option value="All">
            All Restaurants
          </option>

          {restaurants.map(
            (restaurant) => (
              <option
                key={restaurant._id}
                value={restaurant._id}
              >
                {restaurant.name}
              </option>
            )
          )}

        </select>

        {/* CATEGORY FILTER */}

        <select
          value={categoryFilter}
          onChange={(e) => {
            setCategoryFilter(
              e.target.value
            );

            setSubcategoryFilter(
              "All"
            );
          }}
        >

          <option value="All">
            All Categories
          </option>

          {categories.map(
            (category) => (
              <option
                key={category}
                value={category}
              >
                {category}
              </option>
            )
          )}

        </select>

        {/* SUBCATEGORY FILTER */}

        <select
          value={subcategoryFilter}
          disabled={
            categoryFilter === "All"
          }
          onChange={(e) =>
            setSubcategoryFilter(
              e.target.value
            )
          }
        >

          <option value="All">
            All Subcategories
          </option>

          {filterSubcategories.map(
            (subcategory) => (
              <option
                key={subcategory}
                value={subcategory}
              >
                {subcategory}
              </option>
            )
          )}

        </select>

        {/* COUNT */}

        <div className="admin-food-count">

          <FaUtensils />

          {filteredFoodItems.length} Food Items

        </div>

      </div>

      {/* ================================================
          TABLE
      ================================================ */}

      <div className="admin-food-table-wrapper">

        {loading ? (

          <div className="admin-food-empty">

            <FaUtensils />

            <h3>
              Loading food items...
            </h3>

            <p>
              Please wait while food items
              are loaded.
            </p>

          </div>

        ) : (

          <table className="admin-food-table">

            <thead>

              <tr>

                <th>Food</th>

                <th>
                  Restaurant
                </th>

                <th>
                  Category
                </th>

                <th>
                  Subcategory
                </th>

                <th>
                  Price
                </th>

                <th>
                  Rating
                </th>

                <th>
                  Status
                </th>

                <th>
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {filteredFoodItems.map(
                (food) => {

                  const restaurantName =
                    getRestaurantName(
                      food
                    );

                  const foodCategory =
                    getFoodCategory(
                      food
                    );

                  const foodSubcategory =
                    getFoodSubcategory(
                      food
                    );

                  return (

                    <tr
                      key={food._id}
                    >

                      {/* FOOD */}

                      <td>

                        <div className="admin-food-info">

                          <img
                            src={getFoodImage(
                              food.image
                            )}
                            alt={
                              food.name
                            }
                            onError={(
                              e
                            ) => {

                              e.currentTarget.onerror =
                                null;

                              e.currentTarget.src =
                                "/images/food/default-food.jpg";

                            }}
                          />

                          <div>

                            <strong>
                              {food.name}
                            </strong>

                            <span>
                              ID #
                              {food._id}
                            </span>

                          </div>

                        </div>

                      </td>

                      {/* RESTAURANT */}

                      <td>

                        <span className="admin-food-restaurant">

                          <FaStore />

                          {restaurantName}

                        </span>

                      </td>

                      {/* CATEGORY */}

                      <td>

                        <span className="admin-food-category">

                          {foodCategory}

                        </span>

                      </td>

                      {/* SUBCATEGORY */}

                      <td>

                        <span className="admin-food-category">

                          {foodSubcategory}

                        </span>

                      </td>

                      {/* PRICE */}

                      <td>

                        <strong className="admin-food-price">

                          â‚¹
                          {Number(
                            food.price || 0
                          ).toLocaleString(
                            "en-IN"
                          )}

                        </strong>

                      </td>

                      {/* RATING */}

                      <td>

                        <span className="admin-food-rating">

                          <FaStar />

                          {Number(
                            food.rating || 0
                          ).toFixed(1)}

                        </span>

                      </td>

                      {/* STATUS */}

                      <td>

                        <span
                          className={`admin-food-status ${
                            food.status ===
                            "Available"
                              ? ""
                              : "unavailable"
                          }`}
                        >

                          {food.status ||
                            "Available"}

                        </span>

                      </td>

                      {/* ACTIONS */}

                      <td>

                        <div className="admin-food-actions">

                          <button
                            type="button"
                            className="admin-food-edit"
                            onClick={() =>
                              openEditModal(
                                food
                              )
                            }
                            title="Edit"
                          >
                            <FaEdit />
                          </button>

                          <button
                            type="button"
                            className="admin-food-delete"
                            onClick={() =>
                              handleDelete(
                                food._id
                              )
                            }
                            title="Delete"
                          >
                            <FaTrash />
                          </button>

                        </div>

                      </td>

                    </tr>

                  );
                }
              )}

            </tbody>

          </table>

        )}

        {/* ================================================
            EMPTY
        ================================================ */}

        {!loading &&
          filteredFoodItems.length ===
            0 && (

            <div className="admin-food-empty">

              <FaUtensils />

              <h3>
                No food items found
              </h3>

              <p>
                Try another search or
                filter.
              </p>

            </div>

          )}

      </div>

      {/* ================================================
          ADD / EDIT MODAL
      ================================================ */}

      {showModal && (

        <div
          className="admin-food-modal-overlay"
          onClick={closeModal}
        >

          <div
            className="admin-food-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            {/* MODAL HEADER */}

            <div className="admin-food-modal-header">

              <div>

                <span>
                  FOOD ITEM
                </span>

                <h2>

                  {editingFood
                    ? "Edit Food Item"
                    : "Add Food Item"}

                </h2>

              </div>

              <button
                type="button"
                onClick={closeModal}
              >
                <FaTimes />
              </button>

            </div>

            {/* FORM */}

            <form
              onSubmit={
                handleSubmit
              }
            >

              <div className="admin-food-form-grid">

                {/* RESTAURANT */}

                <div className="admin-food-input-group">

                  <label>
                    Restaurant
                  </label>

                  <select
                    name="restaurant"
                    value={
                      form.restaurant
                    }
                    onChange={
                      handleChange
                    }
                    required
                  >

                    <option value="">
                      Select restaurant
                    </option>

                    {restaurants.map(
                      (
                        restaurant
                      ) => (

                        <option
                          key={
                            restaurant._id
                          }
                          value={
                            restaurant._id
                          }
                        >
                          {
                            restaurant.name
                          }
                        </option>

                      )
                    )}

                  </select>

                </div>

                {/* FOOD NAME */}

                <div className="admin-food-input-group">

                  <label>
                    Food Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={
                      form.name
                    }
                    onChange={
                      handleChange
                    }
                    placeholder="Enter food name"
                    required
                  />

                </div>

                {/* CATEGORY */}

                <div className="admin-food-input-group">

                  <label>
                    Category
                  </label>

                  <select
                    name="category"
                    value={
                      form.category
                    }
                    onChange={
                      handleChange
                    }
                    required
                  >

                    <option value="">
                      Select category
                    </option>

                    {categories.map(
                      (
                        category
                      ) => (

                        <option
                          key={
                            category
                          }
                          value={
                            category
                          }
                        >
                          {category}
                        </option>

                      )
                    )}

                  </select>

                </div>

                {/* SUBCATEGORY */}

                <div className="admin-food-input-group">

                  <label>
                    Subcategory
                  </label>

                  <select
                    name="subcategory"
                    value={
                      form.subcategory
                    }
                    onChange={
                      handleChange
                    }
                    disabled={
                      !form.category
                    }
                    required
                  >

                    <option value="">
                      {form.category
                        ? "Select subcategory"
                        : "Select category first"}
                    </option>

                    {formSubcategories.map(
                      (
                        subcategory
                      ) => (

                        <option
                          key={
                            subcategory
                          }
                          value={
                            subcategory
                          }
                        >
                          {
                            subcategory
                          }
                        </option>

                      )
                    )}

                  </select>

                </div>

                {/* PRICE */}

                <div className="admin-food-input-group">

                  <label>
                    Price
                  </label>

                  <input
                    type="number"
                    name="price"
                    value={
                      form.price
                    }
                    onChange={
                      handleChange
                    }
                    min="0"
                    placeholder="249"
                    required
                  />

                </div>

                {/* RATING */}

                <div className="admin-food-input-group">

                  <label>
                    Rating
                  </label>

                  <input
                    type="number"
                    name="rating"
                    value={
                      form.rating
                    }
                    onChange={
                      handleChange
                    }
                    min="0"
                    max="5"
                    step="0.1"
                    placeholder="4.5"
                  />

                </div>

                {/* IMAGE */}

                <div className="admin-food-input-group">

                  <label>
                    Image URL / Path
                  </label>

                  <input
                    type="text"
                    name="image"
                    value={
                      form.image
                    }
                    onChange={
                      handleChange
                    }
                    placeholder="/images/food/biryani.jpg"
                  />

                </div>

                {/* STATUS */}

                <div className="admin-food-input-group">

                  <label>
                    Status
                  </label>

                  <select
                    name="status"
                    value={
                      form.status
                    }
                    onChange={
                      handleChange
                    }
                  >

                    <option value="Available">
                      Available
                    </option>

                    <option value="Unavailable">
                      Unavailable
                    </option>

                  </select>

                </div>

                {/* DESCRIPTION */}

                <div className="admin-food-input-group admin-food-full">

                  <label>
                    Description
                  </label>

                  <textarea
                    name="description"
                    value={
                      form.description
                    }
                    onChange={
                      handleChange
                    }
                    placeholder="Enter food description"
                    rows="4"
                  />

                </div>

                {/* VEG */}

                <div className="admin-food-checkbox">

                  <label>

                    <input
                      type="checkbox"
                      name="isVeg"
                      checked={
                        form.isVeg
                      }
                      onChange={
                        handleChange
                      }
                    />

                    <span>
                      Vegetarian
                    </span>

                  </label>

                </div>

              </div>

              {/* MODAL ACTIONS */}

              <div className="admin-food-modal-actions">

                <button
                  type="button"
                  className="admin-food-cancel"
                  onClick={
                    closeModal
                  }
                  disabled={
                    saving
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="admin-food-save"
                  disabled={
                    saving
                  }
                >

                  {saving
                    ? "Saving..."
                    : editingFood
                    ? "Update Food"
                    : "Add Food"}

                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
};

export default AdminFoodItems;
