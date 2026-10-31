
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  FaArrowLeft,
  FaArrowRight,
  FaCheck,
  FaClock,
  FaMapMarkerAlt,
  FaMotorcycle,
  FaStar,
  FaShoppingCart,
  FaTimes,
  FaUtensils,
} from "react-icons/fa";

import { useCartContext } from "../../context/CartContext";

import "./FoodDetails.css";
import {
  getFoodImage,
  getRestaurantImage,
  handleFoodImageError,
  handleRestaurantImageError,
} from "../../utils/imageHelper";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

const FoodDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { addToCart } = useCartContext();

  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);

  const [loading, setLoading] = useState(true);
  const [foodLoading, setFoodLoading] = useState(true);

  const [error, setError] = useState("");

  // Selected category
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Premium cart popup
  const [cartPopup, setCartPopup] = useState({
    show: false,
    message: "",
  });

  // =====================================================
  // GET RESTAURANT + FOOD ITEMS
  // =====================================================

  useEffect(() => {
    const fetchRestaurantAndFood = async () => {
      if (!id) {
        setLoading(false);
        setFoodLoading(false);
        setError("Restaurant ID is missing");
        return;
      }

      try {
        setLoading(true);
        setFoodLoading(true);
        setError("");

        // 1. GET RESTAURANT

        const restaurantResponse = await fetch(
          `${API_URL}/api/restaurants/${id}`
        );

        if (!restaurantResponse.ok) {
          throw new Error("Restaurant not found");
        }

        const restaurantData = await restaurantResponse.json();

        const restaurantInfo =
          restaurantData?.data ||
          restaurantData?.restaurant ||
          restaurantData;

        setRestaurant(restaurantInfo);

        // 2. GET FOOD ITEMS

        const foodResponse = await fetch(
          `${API_URL}/api/food/restaurant/${id}`
        );

        if (!foodResponse.ok) {
          throw new Error("Unable to load food items");
        }

        const foodData = await foodResponse.json();

        const foods = Array.isArray(foodData)
          ? foodData
          : foodData?.data ||
          foodData?.foodItems ||
          [];

        // 3. FILTER RESTAURANT FOOD

        const restaurantFoods = foods.filter((food) => {
          const restaurantId =
            typeof food.restaurant === "object"
              ? food.restaurant?._id
              : food.restaurant;

          return (
            String(restaurantId) === String(id) &&
            food.isAvailable !== false &&
            food.status !== "Unavailable"
          );
        });

        setMenuItems(restaurantFoods);

        // Reset category when restaurant changes
        setSelectedCategory("All");
      } catch (err) {
        console.error("Food Details Error:", err);

        setError(err.message || "Something went wrong");
        setMenuItems([]);
      } finally {
        setLoading(false);
        setFoodLoading(false);
      }
    };

    fetchRestaurantAndFood();
  }, [id]);

  // =====================================================
  // CATEGORY LIST
  // =====================================================

  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(
        menuItems
          .map((item) => item.category)
          .filter(Boolean)
      ),
    ];

    return ["All", ...uniqueCategories];
  }, [menuItems]);

  // =====================================================
  // FILTERED FOOD ITEMS
  // =====================================================

  const filteredMenuItems = useMemo(() => {
    if (selectedCategory === "All") {
      return menuItems;
    }

    return menuItems.filter(
      (item) => item.category === selectedCategory
    );
  }, [menuItems, selectedCategory]);

  // =====================================================
  // BACK TO RESTAURANTS
  // =====================================================

  const handleBack = () => {
    navigate("/restaurants");
  };

  // =====================================================
  // CLOSE CART POPUP
  // =====================================================

  const closeCartPopup = () => {
    setCartPopup({
      show: false,
      message: "",
    });
  };

  // =====================================================
  // ADD TO CART
  // =====================================================

  const handleAddToCart = (item) => {
    if (!restaurant) return;

    addToCart({
      id: item._id || item.id,
      name: item.name,
      price: Number(item.price) || 0,
      image: item.image,
      description: item.description,
      category: item.category,
      subcategory: item.subcategory,
      rating: item.rating,
      isVeg: item.isVeg,

      restaurantId: id,
      restaurantName: restaurant.name,

      quantity: 1,
    });

    // Show premium popup instead of browser alert
    setCartPopup({
      show: true,
      message: `${item.name} has been added to your cart.`,
    });
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="food-details-message">
        <div className="loading-spinner"></div>

        <h2>Loading restaurant...</h2>

        <p>
          Please wait while we load the restaurant.
        </p>
      </div>
    );
  }

  // =====================================================
  // ERROR
  // =====================================================

  if (error || !restaurant) {
    return (
      <div className="food-details-message">
        <div className="not-found-icon">
          <FaUtensils />
        </div>

        <h1>Restaurant Not Found</h1>

        <p>
          {error ||
            "Sorry, we couldn't find this restaurant."}
        </p>

        <button
          type="button"
          className="back-button"
          onClick={handleBack}
        >
          <FaArrowLeft />
          Back to Restaurants
        </button>
      </div>
    );
  }

  // =====================================================
  // MAIN PAGE
  // =====================================================

  return (
    <div className="food-details-page">

      {/* PREMIUM CART POPUP */}

      {cartPopup.show && (
        <div
          className="qb-popup-overlay"
          onClick={closeCartPopup}
        >
          <div
            className="qb-popup-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="qb-popup-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="qb-popup-close"
              onClick={closeCartPopup}
              aria-label="Close popup"
            >
              <FaTimes />
            </button>

            <div className="qb-popup-success-icon">
              <FaCheck />
            </div>

            <span className="qb-popup-eyebrow">
              QUICKBITE
            </span>

            <h2 id="qb-popup-title">
              Added to Cart!
            </h2>

            <p>{cartPopup.message}</p>

            <div className="qb-popup-actions">
              <button
                type="button"
                className="qb-popup-primary"
                onClick={() => navigate("/cart")}
              >
                <FaShoppingCart />

                <span>View Cart</span>

                <FaArrowRight />
              </button>

              <button
                type="button"
                className="qb-popup-secondary"
                onClick={closeCartPopup}
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BACK BUTTON */}

      <button
        type="button"
        className="back-button"
        onClick={handleBack}
      >
        <FaArrowLeft />
        Back to Restaurants
      </button>

      {/* RESTAURANT HEADER */}

      <section className="restaurant-details">
        <div className="restaurant-details-image">
          <img
            src={getRestaurantImage(restaurant)}
            alt={restaurant.name}
            loading="eager"
            decoding="async"
            onError={(e) => {
              handleRestaurantImageError(e, restaurant);
            }}
          />
        </div>

        <div className="restaurant-details-content">
          <div className="restaurant-title-row">
            <div>
              <span className="restaurant-label">
                QUICKBITE RESTAURANT
              </span>

              <h1>{restaurant.name}</h1>
            </div>

            <div className="restaurant-rating-large">
              <FaStar />

              <span>
                {restaurant.rating
                  ? Number(restaurant.rating).toFixed(1)
                  : "0.0"}
              </span>
            </div>
          </div>

          <p className="restaurant-cuisine">
            {restaurant.cuisine || "Delicious food"}
          </p>

          <div className="restaurant-details-info">
            <span>
              <FaClock />

              {restaurant.time || "30-40 min"}
            </span>

            <span>
              <FaMotorcycle />

              {restaurant.delivery || "Free Delivery"}
            </span>

            <span>
              <FaMapMarkerAlt />

              {restaurant.location || "Nearby"}
            </span>
          </div>
        </div>
      </section>

      {/* MENU SECTION */}

      <section className="menu-section">
        <div className="menu-heading">
          <span>OUR MENU</span>

          <h2>Delicious Food</h2>

          <p>
            Choose your favourite dishes from{" "}
            <strong>{restaurant.name}</strong>
          </p>
        </div>

        {/* FOOD LOADING */}

        {foodLoading && (
          <div className="food-details-message">
            <div className="loading-spinner"></div>

            <h2>Loading menu...</h2>

            <p>
              Please wait while we load the food items.
            </p>
          </div>
        )}

        {/* CATEGORY FILTER */}

        {!foodLoading && menuItems.length > 0 && (
          <div className="food-category-filters">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={
                  selectedCategory === category
                    ? "active"
                    : ""
                }
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {/* NO FOOD */}

        {!foodLoading && menuItems.length === 0 && (
          <div className="food-details-message">
            <div className="not-found-icon">
              <FaUtensils />
            </div>

            <h2>No Menu Available</h2>

            <p>
              This restaurant has no food items available right now.
            </p>
          </div>
        )}

        {/* NO FOOD IN SELECTED CATEGORY */}

        {!foodLoading &&
          menuItems.length > 0 &&
          filteredMenuItems.length === 0 && (
            <div className="food-details-message">
              <div className="not-found-icon">
                <FaUtensils />
              </div>

              <h2>No Food Found</h2>

              <p>
                No food items are available in{" "}
                <strong>{selectedCategory}</strong>.
              </p>

              <button
                type="button"
                className="back-button"
                onClick={() => setSelectedCategory("All")}
              >
                Show All Food
              </button>
            </div>
          )}

        {/* FOOD GRID */}

        {!foodLoading && filteredMenuItems.length > 0 && (
          <div className="food-menu-grid">
            {filteredMenuItems.map((item) => (
              <div
                className="food-menu-card"
                key={item._id || item.id}
              >
                {/* FOOD IMAGE */}

                <div className="food-menu-image">
                  <img
                    src={getFoodImage(item)}
                    alt={item.name}
                    loading="eager"
                    decoding="async"
                    onError={(e) => {
                      handleFoodImageError(e, item);
                    }}
                  />

                  {/* RATING */}

                  <div className="food-image-badge">
                    <FaStar />

                    {item.rating
                      ? Number(item.rating).toFixed(1)
                      : "Popular"}
                  </div>

                  {/* VEG */}

                  {item.isVeg && (
                    <div className="veg-badge">
                      VEG
                    </div>
                  )}
                </div>

                {/* FOOD CONTENT */}

                <div className="food-menu-content">
                  <h3>{item.name}</h3>

                  <p>
                    {item.description ||
                      "Delicious food prepared with fresh ingredients."}
                  </p>

                  {/* CATEGORY */}

                  <div className="food-tags">
                    {item.category && (
                      <span className="food-category">
                        {item.category}
                      </span>
                    )}

                    {item.subcategory && (
                      <span className="food-subcategory">
                        {item.subcategory}
                      </span>
                    )}
                  </div>

                  {/* PRICE + ADD */}

                  <div className="food-menu-bottom">
                    <strong>
                      â‚¹
                      {Number(item.price || 0).toLocaleString(
                        "en-IN"
                      )}
                    </strong>

                    <button
                      type="button"
                      onClick={() => handleAddToCart(item)}
                    >
                      <FaShoppingCart />
                      Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default FoodDetails;

