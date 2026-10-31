import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaSearch,
  FaStar,
  FaClock,
  FaMapMarkerAlt,
  FaUtensils,
  FaEye,
  FaRedo,
  FaTimes,
  FaStore,
  FaLayerGroup,
} from "react-icons/fa";

import {
  getRestaurantImage,
  handleRestaurantImageError,
} from "../../../utils/imageHelper";
import "./AdminRestaurants.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

const categoryOptions = {
  Italian: ["Pizza", "Pasta", "Classic Italian"],
  Indian: ["Biryani", "Mughlai", "North Indian", "Punjabi"],
  "South Indian": ["Dosa & Idli", "Tiffin & Breakfast", "Traditional"],
  Chinese: ["Noodles & Rice", "Dim Sum", "Chinese Specials"],
  Healthy: ["Vegetarian", "Healthy Bowls", "Superfoods"],
  Cafe: ["Coffee & Continental", "Bakery & Desserts"],
  "Fast Food": ["Burgers", "Fries & Snacks", "Wraps"],
};

const emptyForm = {
  name: "",
  image: "",
  category: "Indian",
  subcategory: "North Indian",
  cuisine: "",
  rating: "4.8",
  time: "20-25 min",
  delivery: "Free Delivery",
  location: "Pune",
  price: "350",
  status: "Active",
};

const AdminRestaurants = () => {
  const navigate = useNavigate();

  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search & Filter
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState(emptyForm);

  // ==========================================
  // FETCH RESTAURANTS
  // ==========================================

  const fetchRestaurants = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/api/restaurants`);

      if (!response.ok) {
        throw new Error("Failed to fetch restaurants");
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("Invalid restaurant data");
      }

      setRestaurants(data);
    } catch (err) {
      console.error("Fetch restaurants error:", err);
      setError("Unable to load restaurants from server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRestaurants();
  }, []);

  // ==========================================
  // FILTERED RESTAURANTS
  // ==========================================

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter((r) => {
      const q = searchTerm.trim().toLowerCase();
      const matchSearch =
        !q ||
        (r.name && r.name.toLowerCase().includes(q)) ||
        (r.cuisine && r.cuisine.toLowerCase().includes(q)) ||
        (r.location && r.location.toLowerCase().includes(q)) ||
        (r.category && r.category.toLowerCase().includes(q));

      const matchCategory =
        categoryFilter === "All" || r.category === categoryFilter;

      const matchStatus =
        statusFilter === "All" || r.status === statusFilter;

      return matchSearch && matchCategory && matchStatus;
    });
  }, [restaurants, searchTerm, categoryFilter, statusFilter]);

  // Unique categories for filter
  const categoriesList = useMemo(() => {
    const set = new Set(restaurants.map((r) => r.category).filter(Boolean));
    return Array.from(set);
  }, [restaurants]);

  // Stats calculation
  const stats = useMemo(() => {
    const total = restaurants.length;
    const active = restaurants.filter((r) => r.status === "Active").length;
    const avgRating = total
      ? (
          restaurants.reduce((acc, curr) => acc + (Number(curr.rating) || 0), 0) /
          total
        ).toFixed(1)
      : "0.0";
    return { total, active, categoriesCount: categoriesList.length, avgRating };
  }, [restaurants, categoriesList]);

  // ==========================================
  // FORM HANDLERS
  // ==========================================

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      const updated = { ...prev, [name]: value };

      if (name === "category" && categoryOptions[value]) {
        updated.subcategory = categoryOptions[value][0] || "";
      }

      return updated;
    });
  };

  const openAddModal = () => {
    setIsEditing(false);
    setEditingId(null);
    setFormData(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (restaurant) => {
    setIsEditing(true);
    setEditingId(restaurant._id);
    setFormData({
      name: restaurant.name || "",
      image: restaurant.image || "",
      category: restaurant.category || "Indian",
      subcategory: restaurant.subcategory || "",
      cuisine: restaurant.cuisine || "",
      rating: String(restaurant.rating ?? "4.8"),
      time: restaurant.time || "20-25 min",
      delivery: restaurant.delivery || "Free Delivery",
      location: restaurant.location || "Pune",
      price: String(restaurant.price ?? "350"),
      status: restaurant.status || "Active",
    });
    setShowModal(true);
  };

  const closeModal = () => {
    if (saving) return;
    setShowModal(false);
    setIsEditing(false);
    setEditingId(null);
    setFormData(emptyForm);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert("Please enter restaurant name.");
      return;
    }

    if (!formData.image.trim()) {
      alert("Please enter restaurant image path or URL.");
      return;
    }

    if (!formData.cuisine.trim()) {
      alert("Please enter cuisine details.");
      return;
    }

    const payload = {
      name: formData.name.trim(),
      image: formData.image.trim(),
      category: formData.category,
      subcategory: formData.subcategory,
      cuisine: formData.cuisine.trim(),
      rating: formData.rating ? Number(formData.rating) : 4.8,
      time: formData.time.trim() || "20-25 min",
      delivery: formData.delivery.trim() || "Free Delivery",
      location: formData.location.trim() || "Pune",
      price: formData.price ? Number(formData.price) : 350,
      status: formData.status || "Active",
    };

    try {
      setSaving(true);

      const url = isEditing
        ? `${API_URL}/api/restaurants/${editingId}`
        : `${API_URL}/api/restaurants`;

      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const resData = await res.json();

      if (!res.ok) {
        throw new Error(resData.message || resData.error || "Save failed");
      }

      alert(
        isEditing
          ? "Restaurant updated successfully! âœ…"
          : "Restaurant added successfully! âœ…"
      );

      closeModal();
      await fetchRestaurants();
    } catch (err) {
      console.error("Save restaurant error:", err);
      alert(err.message || "Failed to save restaurant.");
    } finally {
      setSaving(false);
    }
  };

  // ==========================================
  // DELETE RESTAURANT
  // ==========================================

  const handleDelete = async (id, name) => {
    const ok = window.confirm(
      `Are you sure you want to delete "${name || "this restaurant"}"?`
    );
    if (!ok) return;

    try {
      const res = await fetch(`${API_URL}/api/restaurants/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Failed to delete");
      }

      setRestaurants((prev) => prev.filter((r) => r._id !== id));
      alert("Restaurant deleted successfully. âœ…");
    } catch (err) {
      console.error("Delete restaurant error:", err);
      alert(err.message || "Unable to delete restaurant.");
    }
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div className="admin-restaurants-page">
      {/* ======================================
          PAGE TOP HEADER
      ======================================= */}
      <div className="admin-page-top">
        <div className="admin-page-title-group">
          <span className="admin-page-label">Management Portal</span>
          <h1>Restaurant Directory</h1>
          <p>
            Manage restaurant outlets, menus, categories, delivery and ratings.
          </p>
        </div>

        <div className="admin-page-top-actions">
          <button
            type="button"
            className="admin-refresh-btn"
            onClick={fetchRestaurants}
            title="Refresh list"
          >
            <FaRedo /> Refresh
          </button>

          <button
            type="button"
            className="admin-primary-btn"
            onClick={openAddModal}
          >
            <FaPlus /> Add Restaurant
          </button>
        </div>
      </div>

      {/* ======================================
          STATS OVERVIEW
      ======================================= */}
      <div className="admin-stats-row">
        <div className="admin-stat-card">
          <div className="admin-stat-icon orange">
            <FaStore />
          </div>
          <div className="admin-stat-info">
            <h3>{stats.total}</h3>
            <span>Total Restaurants</span>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon green">
            <FaUtensils />
          </div>
          <div className="admin-stat-info">
            <h3>{stats.active}</h3>
            <span>Active Outlets</span>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon blue">
            <FaLayerGroup />
          </div>
          <div className="admin-stat-info">
            <h3>{stats.categoriesCount}</h3>
            <span>Cuisine Categories</span>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon purple">
            <FaStar />
          </div>
          <div className="admin-stat-info">
            <h3>{stats.avgRating}</h3>
            <span>Average Rating</span>
          </div>
        </div>
      </div>

      {/* ======================================
          TOOLBAR & FILTERS
      ======================================= */}
      <div className="restaurant-toolbar">
        <div className="admin-toolbar-left">
          {/* SEARCH */}
          <div className="admin-search-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search by name, cuisine, location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <FaTimes
                style={{ cursor: "pointer", color: "#94a3b8" }}
                onClick={() => setSearchTerm("")}
              />
            )}
          </div>

          {/* CATEGORY FILTER */}
          <select
            className="admin-filter-select"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="All">All Categories</option>
            {categoriesList.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          {/* STATUS FILTER */}
          <select
            className="admin-filter-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div className="restaurant-count">
          Showing <strong>{filteredRestaurants.length}</strong> of{" "}
          <strong>{restaurants.length}</strong> restaurants
        </div>
      </div>

      {/* ======================================
          RESTAURANTS TABLE
      ======================================= */}
      {loading ? (
        <div className="admin-loading-card">
          <p>Loading restaurants from database...</p>
        </div>
      ) : error ? (
        <div className="admin-empty-state">
          <h3>Failed to Load Data</h3>
          <p>{error}</p>
          <button
            type="button"
            className="admin-primary-btn"
            onClick={fetchRestaurants}
            style={{ margin: "0 auto" }}
          >
            Try Again
          </button>
        </div>
      ) : filteredRestaurants.length === 0 ? (
        <div className="admin-empty-state">
          <FaStore />
          <h3>No Restaurants Found</h3>
          <p>
            {searchTerm || categoryFilter !== "All" || statusFilter !== "All"
              ? "No restaurants matched your filters. Try resetting search."
              : "No restaurants currently in database. Click below to add one."}
          </p>
          {searchTerm || categoryFilter !== "All" || statusFilter !== "All" ? (
            <button
              type="button"
              className="admin-refresh-btn"
              style={{ margin: "0 auto" }}
              onClick={() => {
                setSearchTerm("");
                setCategoryFilter("All");
                setStatusFilter("All");
              }}
            >
              Reset Filters
            </button>
          ) : (
            <button
              type="button"
              className="admin-primary-btn"
              style={{ margin: "0 auto" }}
              onClick={openAddModal}
            >
              <FaPlus /> Add Restaurant
            </button>
          )}
        </div>
      ) : (
        <div className="admin-restaurants-table-wrapper">
          <table className="admin-restaurants-table">
            <thead>
              <tr>
                <th>Restaurant</th>
                <th>Category</th>
                <th>Location</th>
                <th>Rating</th>
                <th>Delivery Time</th>
                <th>Avg. Price</th>
                <th>Status</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRestaurants.map((restaurant) => {
                const img = getRestaurantImage(restaurant);

                return (
                  <tr key={restaurant._id}>
                    {/* RESTAURANT INFO */}
                    <td>
                      <div className="admin-restaurant-cell">
                        <img
                          src={img}
                          alt={restaurant.name}
                          className="admin-restaurant-thumb"
                          onError={(e) => {
                            handleRestaurantImageError(e, restaurant);
                          }}
                        />
                        <div className="admin-restaurant-meta">
                          <strong>{restaurant.name}</strong>
                          <span>{restaurant.cuisine || "Various Cuisines"}</span>
                        </div>
                      </div>
                    </td>

                    {/* CATEGORY & SUBCATEGORY */}
                    <td>
                      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                        <span className="admin-badge-category">
                          {restaurant.category || "General"}
                        </span>
                        {restaurant.subcategory && (
                          <span className="admin-badge-sub">
                            {restaurant.subcategory}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* LOCATION */}
                    <td>
                      <span className="admin-location-cell">
                        <FaMapMarkerAlt />
                        {restaurant.location || "Pune"}
                      </span>
                    </td>

                    {/* RATING */}
                    <td>
                      <span className="admin-rating-badge">
                        <FaStar />
                        {Number(restaurant.rating || 0).toFixed(1)}
                      </span>
                    </td>

                    {/* TIME */}
                    <td>
                      <span className="admin-time-cell">
                        <FaClock />
                        {restaurant.time || "20-25 min"}
                      </span>
                    </td>

                    {/* PRICE */}
                    <td>
                      <span className="admin-price-cell">
                        â‚¹{restaurant.price ?? 300}
                      </span>
                    </td>

                    {/* STATUS */}
                    <td>
                      <span
                        className={`admin-status-pill ${
                          restaurant.status === "Active" ? "active" : "inactive"
                        }`}
                      >
                        <span className="admin-status-dot" />
                        {restaurant.status || "Active"}
                      </span>
                    </td>

                    {/* ACTIONS */}
                    <td style={{ textAlign: "right" }}>
                      <div
                        className="admin-actions-cell"
                        style={{ justifyContent: "flex-end" }}
                      >
                        {/* VIEW MENU */}
                        <button
                          type="button"
                          className="admin-action-btn view"
                          title="View Menu on Customer App"
                          onClick={() => navigate(`/food/${restaurant._id}`)}
                        >
                          <FaEye />
                        </button>

                        {/* EDIT */}
                        <button
                          type="button"
                          className="admin-action-btn edit"
                          title="Edit Restaurant"
                          onClick={() => openEditModal(restaurant)}
                        >
                          <FaEdit />
                        </button>

                        {/* DELETE */}
                        <button
                          type="button"
                          className="admin-action-btn delete"
                          title="Delete Restaurant"
                          onClick={() =>
                            handleDelete(restaurant._id, restaurant.name)
                          }
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* ======================================
          MODAL (ADD / EDIT RESTAURANT)
      ======================================= */}
      {showModal && (
        <div className="admin-modal-overlay" onClick={closeModal}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <div>
                <span>{isEditing ? "Update Details" : "New Outlet"}</span>
                <h2>{isEditing ? "Edit Restaurant" : "Add New Restaurant"}</h2>
              </div>
              <button
                type="button"
                className="admin-modal-close-btn"
                onClick={closeModal}
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="admin-form-grid">
                {/* NAME */}
                <div className="admin-input-group full-width">
                  <label>Restaurant Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g. Pizza Palace"
                    required
                  />
                </div>

                {/* CATEGORY */}
                <div className="admin-input-group">
                  <label>Category *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                  >
                    {Object.keys(categoryOptions).map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* SUBCATEGORY */}
                <div className="admin-input-group">
                  <label>Subcategory *</label>
                  <select
                    name="subcategory"
                    value={formData.subcategory}
                    onChange={handleInputChange}
                    required
                  >
                    {(categoryOptions[formData.category] || []).map((sub) => (
                      <option key={sub} value={sub}>
                        {sub}
                      </option>
                    ))}
                  </select>
                </div>

                {/* CUISINE */}
                <div className="admin-input-group">
                  <label>Cuisine Description *</label>
                  <input
                    type="text"
                    name="cuisine"
                    value={formData.cuisine}
                    onChange={handleInputChange}
                    placeholder="e.g. Italian, Wood-fired Pizza"
                    required
                  />
                </div>

                {/* IMAGE PATH */}
                <div className="admin-input-group">
                  <label>Image (Path or URL) *</label>
                  <input
                    type="text"
                    name="image"
                    value={formData.image}
                    onChange={handleInputChange}
                    placeholder="e.g. /pepperoni_pizza.jpg"
                    required
                  />
                </div>

                {/* LOCATION */}
                <div className="admin-input-group">
                  <label>Location / Area *</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="e.g. Baner, Pune"
                    required
                  />
                </div>

                {/* DELIVERY TIME */}
                <div className="admin-input-group">
                  <label>Delivery Time *</label>
                  <input
                    type="text"
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    placeholder="e.g. 20-25 min"
                    required
                  />
                </div>

                {/* RATING */}
                <div className="admin-input-group">
                  <label>Rating (0.0 - 5.0)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="5"
                    name="rating"
                    value={formData.rating}
                    onChange={handleInputChange}
                    placeholder="4.8"
                  />
                </div>

                {/* AVG PRICE FOR TWO */}
                <div className="admin-input-group">
                  <label>Avg. Price for Two (â‚¹)</label>
                  <input
                    type="number"
                    min="0"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="350"
                  />
                </div>

                {/* STATUS */}
                <div className="admin-input-group full-width">
                  <label>Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              {/* MODAL ACTIONS */}
              <div className="admin-modal-actions">
                <button
                  type="button"
                  className="admin-cancel-btn"
                  onClick={closeModal}
                  disabled={saving}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="admin-save-btn"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : isEditing
                    ? "Save Changes"
                    : "Create Restaurant"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminRestaurants;

