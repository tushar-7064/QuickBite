import { useEffect, useState } from "react";
import RestaurantCard from "../../components/RestaurantCard/RestaurantCard";
import "./Restaurants.css";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5001"}/api/restaurants`;

const Restaurants = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchRestaurants = async () => {
    try {
      setLoading(true);
      setError("");

      console.log("Fetching restaurants from:", API_URL);

      const response = await fetch(API_URL);

      console.log("Restaurant API status:", response.status);

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();

      console.log("Restaurant API data:", data);
      console.log("Restaurant count:", data.length);

      if (!Array.isArray(data)) {
        throw new Error("Invalid restaurant data received from server");
      }

      setRestaurants(data);
    } catch (err) {
      console.error("Restaurant fetch error:", err);

      setError(
        "Unable to load restaurants. Please make sure the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRestaurants();
  }, []);

  // =========================
  // LOADING
  // =========================
  if (loading) {
    return (
      <div className="restaurants-page">
        <div className="restaurants-header">
          <span>DISCOVER DELICIOUS FOOD</span>

          <h1>Popular Restaurants</h1>

          <p>Loading restaurants...</p>
        </div>

        <div className="restaurants-grid">
          {[1, 2, 3].map((item) => (
            <div className="restaurant-loading-card" key={item}>
              Loading...
            </div>
          ))}
        </div>
      </div>
    );
  }

  // =========================
  // ERROR
  // =========================
  if (error) {
    return (
      <div className="restaurants-page">
        <div className="restaurants-header">
          <span>DISCOVER DELICIOUS FOOD</span>

          <h1>Popular Restaurants</h1>

          <p style={{ color: "#d32f2f" }}>{error}</p>

          <button
            type="button"
            onClick={fetchRestaurants}
            style={{
              marginTop: "15px",
              padding: "10px 20px",
              border: "none",
              borderRadius: "8px",
              background: "#ff6b35",
              color: "#fff",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // =========================
  // SUCCESS
  // =========================
  return (
    <div className="restaurants-page">

      <div className="restaurants-header">
        <span>DISCOVER DELICIOUS FOOD</span>

        <h1>Popular Restaurants</h1>

        <p>
          Explore the best restaurants and discover your next favorite meal.
        </p>
      </div>

      <div className="restaurants-grid">

        {restaurants.length > 0 ? (
          restaurants.map((restaurant) => (
            <RestaurantCard
              key={restaurant._id}
              restaurant={restaurant}
            />
          ))
        ) : (
          <div className="restaurant-empty">
            <h3>No restaurants found.</h3>

            <p>
              No restaurants are currently available in MongoDB.
            </p>

            <button
              type="button"
              onClick={fetchRestaurants}
              style={{
                marginTop: "15px",
                padding: "10px 20px",
                border: "none",
                borderRadius: "8px",
                background: "#ff6b35",
                color: "#fff",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              Refresh
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default Restaurants;
