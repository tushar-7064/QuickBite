import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const Food = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRestaurant = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${import.meta.env.VITE_API_URL || "http://localhost:5001"}/api/restaurants/${id}`
        );

        if (!response.ok) {
          throw new Error("Restaurant not found");
        }

        const data = await response.json();

        setRestaurant(data);
      } catch (err) {
        console.error("Restaurant fetch error:", err);
        setError("Sorry, we couldn't find this restaurant.");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchRestaurant();
    }
  }, [id]);

  if (loading) {
    return <h2>Loading restaurant...</h2>;
  }

  if (error || !restaurant) {
    return (
      <div>
        <h1>Restaurant Not Found</h1>
        <p>{error}</p>

        <button onClick={() => navigate("/restaurants")}>
          Back to Restaurants
        </button>
      </div>
    );
  }

  return (
    <div className="food-page">
      <h1>{restaurant.name}</h1>

      <img
        src={restaurant.image}
        alt={restaurant.name}
        style={{
          width: "300px",
          borderRadius: "12px",
        }}
      />

      <p>{restaurant.cuisine}</p>
      <p>â­ {restaurant.rating}</p>
      <p>ðŸ• {restaurant.time}</p>
      <p>ðŸ“ {restaurant.location}</p>

      <h2>Menu</h2>

      <p>Menu items will appear here.</p>

      <button onClick={() => navigate("/restaurants")}>
        Back to Restaurants
      </button>
    </div>
  );
};

export default Food;
