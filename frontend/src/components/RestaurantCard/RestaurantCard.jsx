import "./RestaurantCard.css";

import { useNavigate } from "react-router-dom";

import {
  FaStar,
  FaClock,
  FaMotorcycle,
  FaMapMarkerAlt,
  FaUtensils,
} from "react-icons/fa";

import {
  getRestaurantImage,
  handleRestaurantImageError,
} from "../../utils/imageHelper";

const RestaurantCard = ({ restaurant }) => {
  const navigate = useNavigate();

  // ==========================================
  // VIEW MENU
  // ==========================================

  const handleViewMenu = () => {
    if (!restaurant?._id) {
      console.error("Restaurant ID is missing:", restaurant);
      return;
    }

    console.log("Opening menu:", restaurant._id);

    navigate(`/food/${restaurant._id}`);
  };

  // ==========================================
  // SAFETY CHECK
  // ==========================================

  if (!restaurant) {
    return null;
  }

  // ==========================================
  // IMAGE
  // ==========================================

  const restaurantImg = getRestaurantImage(restaurant);

  return (
    <div className="restaurant-card" onClick={handleViewMenu}>

      {/* ======================================
          RESTAURANT IMAGE
      ======================================= */}

      <div className="restaurant-image">
        <img
          src={restaurantImg}
          alt={restaurant.name || "Restaurant"}
          loading="eager"
          decoding="async"
          onError={(e) => {
            handleRestaurantImageError(e, restaurant);
          }}
        />
      </div>

      {/* ======================================
          RESTAURANT CONTENT
      ======================================= */}

      <div className="restaurant-content">

        {/* ====================================
            NAME + RATING
        ===================================== */}

        <div className="restaurant-header">

          <h3>
            {restaurant.name || "Restaurant"}
          </h3>

          <span className="restaurant-rating">
            <FaStar />
            {restaurant.rating ?? 0}
          </span>

        </div>

        {/* ====================================
            CATEGORY + SUBCATEGORY
        ===================================== */}

        <div className="restaurant-category">

          <span className="category-main">
            {restaurant.category || "Food"}
          </span>

          <span className="category-dot">
            •
          </span>

          <span className="category-sub">
            {restaurant.subcategory || "Other"}
          </span>

        </div>

        {/* ====================================
            CUISINE
        ===================================== */}

        <p className="restaurant-cuisine">
          {restaurant.cuisine || "Multi Cuisine"}
        </p>

        {/* ====================================
            TIME + DELIVERY
        ===================================== */}

        <div className="restaurant-info">

          <span>
            <FaClock />
            {restaurant.time || "30-35 min"}
          </span>

          <span>
            <FaMotorcycle />
            {restaurant.delivery || "Free Delivery"}
          </span>

        </div>

        {/* ====================================
            LOCATION
        ===================================== */}

        <div className="restaurant-location">

          <FaMapMarkerAlt />

          <span>
            {restaurant.location || "Pune"}
          </span>

        </div>

        {/* ====================================
            VIEW MENU
        ===================================== */}

        <div className="restaurant-actions">

          <button
            type="button"
            className="menu-button"
            onClick={handleViewMenu}
          >
            <FaUtensils />

            <span>
              View Menu
            </span>
          </button>

        </div>

      </div>

    </div>
  );
};

export default RestaurantCard;