import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowRight,
  FaClock,
  FaMotorcycle,
  FaStar,
  FaUtensils,
  FaMapMarkerAlt,
} from "react-icons/fa";

import "./Home.css";
import {
  getRestaurantImage,
  handleRestaurantImageError,
} from "../../utils/imageHelper";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

const Home = () => {
  const navigate = useNavigate();

  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  // =====================================================
  // FETCH RESTAURANTS
  // =====================================================

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/restaurants`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch restaurants");
        }

        const data = await response.json();

        // Show only first 3 restaurants
        setRestaurants(Array.isArray(data) ? data.slice(0, 3) : []);
      } catch (error) {
        console.error("Restaurant fetch error:", error);
        setRestaurants([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  // =====================================================
  // NAVIGATION
  // =====================================================

  const handleOrderNow = () => {
    navigate("/restaurants");
  };

  const handleRestaurantClick = (restaurantId) => {
    navigate(`/food/${restaurantId}`);
  };

  const handleBirthdayParty = () => {
    navigate("/birthday-party");
  };

  const handleCatering = () => {
    navigate("/catering");
  };

  // =====================================================
  // EXPLORE ITEMS
  // =====================================================

  const exploreItems = [
    {
      icon: "ðŸ½ï¸",
      title: "OUR MENU",
      description:
        "Explore delicious meals from your favorite restaurants.",
      button: "DISCOVER FOOD",
      action: () => navigate("/menu"),
    },
    {
      icon: "ðŸ“",
      title: "NEARBY RESTAURANTS",
      description:
        "Discover the best restaurants and food outlets near you.",
      button: "FIND RESTAURANTS",
      action: () => navigate("/restaurants"),
    },
    {
      icon: "ðŸŽ‚",
      title: "BIRTHDAY PARTY",
      description:
        "Make your special day memorable with delicious food.",
      button: "BOOK NOW",
      action: handleBirthdayParty,
    },
    {
      icon: "ðŸ”",
      title: "CATERING",
      description:
        "Perfect food catering for parties, weddings and events.",
      button: "BOOK NOW",
      action: handleCatering,
    },
  ];

  return (
    <div className="home-page">

      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <section className="home-hero">
        <div className="hero-overlay"></div>

        <div className="home-hero-container">

          <div className="hero-content">

            <div className="hero-badge">
              <span>ðŸ”¥</span>
              FAST â€¢ FRESH â€¢ DELICIOUS
            </div>

            <h1>
              Your favorite food,
              <br />
              <span>delivered with love.</span>
            </h1>

            <p>
              Discover amazing restaurants, order your favorite
              meals and enjoy fast doorstep delivery with QuickBite.
            </p>

            <div className="hero-buttons">

              <button
                type="button"
                className="hero-order-button"
                onClick={handleOrderNow}
              >
                ORDER ONLINE NOW
                <FaArrowRight />
              </button>

              <button
                type="button"
                className="hero-explore-button"
                onClick={() => navigate("/restaurants")}
              >
                EXPLORE RESTAURANTS
              </button>

            </div>

            <div className="hero-features">

              <div className="hero-feature">
                <div className="feature-icon">
                  âš¡
                </div>
                <div>
                  <strong>Fast Delivery</strong>
                  <span>Quick & reliable</span>
                </div>
              </div>

              <div className="hero-feature">
                <div className="feature-icon">
                  ðŸ´
                </div>
                <div>
                  <strong>Fresh Food</strong>
                  <span>Made with care</span>
                </div>
              </div>

              <div className="hero-feature">
                <div className="feature-icon">
                  â­
                </div>
                <div>
                  <strong>Top Rated</strong>
                  <span>Best restaurants</span>
                </div>
              </div>

            </div>

          </div>

          {/* HERO VISUAL */}

          <div className="hero-visual">

            <div className="hero-glow"></div>

            <div className="hero-main-food">
              ðŸ”
            </div>

            <div className="floating-food food-one">
              ðŸ•
            </div>

            <div className="floating-food food-two">
              ðŸŸ
            </div>

            <div className="floating-food food-three">
              ðŸ¥¤
            </div>

            <div className="delivery-badge">
              <div className="delivery-icon">
                ðŸ›µ
              </div>

              <div>
                <strong>Fast Delivery</strong>
                <span>20â€“30 min</span>
              </div>
            </div>

            <div className="rating-badge">
              <span>â­</span>
              <div>
                <strong>4.9/5</strong>
                <small>Customer Rating</small>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* =====================================================
          QUICK STATS
      ===================================================== */}

      <section className="quick-stats">
        <div className="stats-container">

          <div className="stat-item">
            <div className="stat-icon">ðŸ´</div>
            <div>
              <strong>500+</strong>
              <span>Restaurants</span>
            </div>
          </div>

          <div className="stat-item">
            <div className="stat-icon">ðŸ‘¨â€ðŸ³</div>
            <div>
              <strong>1000+</strong>
              <span>Food Items</span>
            </div>
          </div>

          <div className="stat-item">
            <div className="stat-icon">ðŸš´</div>
            <div>
              <strong>30 Min</strong>
              <span>Fast Delivery</span>
            </div>
          </div>

          <div className="stat-item">
            <div className="stat-icon">â­</div>
            <div>
              <strong>4.9/5</strong>
              <span>Customer Rating</span>
            </div>
          </div>

        </div>
      </section>

      {/* =====================================================
          EXPLORE SECTION
      ===================================================== */}

      <section className="explore-section">

        <div className="home-container">

          <div className="section-header">
            <span>QUICKBITE SERVICES</span>

            <h2>
              Everything you need,
              <br />
              <strong>all in one place.</strong>
            </h2>

            <p>
              From everyday meals to special celebrations,
              QuickBite has something for everyone.
            </p>
          </div>

          <div className="explore-grid">

            {exploreItems.map((item, index) => (
              <div
                className="explore-card"
                key={index}
              >

                <div className="explore-icon">
                  {item.icon}
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <button
                  type="button"
                  onClick={item.action}
                >
                  {item.button}
                  <FaArrowRight />
                </button>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* =====================================================
          POPULAR RESTAURANTS
      ===================================================== */}

      <section className="home-restaurants">

        <div className="home-container">

          <div className="restaurants-header">

            <div>
              <span>DISCOVER GREAT FOOD</span>

              <h2>
                Popular Restaurants
              </h2>

              <p>
                Explore some of the best restaurants available
                on QuickBite.
              </p>
            </div>

            <button
              type="button"
              className="view-all-btn"
              onClick={() => navigate("/restaurants")}
            >
              View All
              <FaArrowRight />
            </button>

          </div>

          {/* RESTAURANT CARDS */}

          {loading ? (

            <div className="restaurant-loading">
              <div className="loading-spinner"></div>
              <p>Finding amazing restaurants...</p>
            </div>

          ) : restaurants.length > 0 ? (

            <div className="restaurant-home-grid">

              {restaurants.map((restaurant) => (

                <div
                  className="home-restaurant-card"
                  key={restaurant._id}
                  onClick={() =>
                    handleRestaurantClick(restaurant._id)
                  }
                >

                  {/* IMAGE */}

                  <div className="home-restaurant-image">

                    <img
                      src={getRestaurantImage(restaurant)}
                      alt={restaurant.name}
                      loading="eager"
                      decoding="async"
                      onError={(e) => {
                        handleRestaurantImageError(e, restaurant);
                      }}
                    />

                    <div className="restaurant-rating">
                      <FaStar />
                      {restaurant.rating || "4.5"}
                    </div>

                    <div className="restaurant-status">
                      â— {restaurant.status || "Active"}
                    </div>

                  </div>

                  {/* CONTENT */}

                  <div className="home-restaurant-content">

                    <div className="restaurant-name-row">

                      <h3>
                        {restaurant.name}
                      </h3>

                      <FaArrowRight className="card-arrow" />

                    </div>

                    <div className="restaurant-category">

                      <FaUtensils />

                      <span>
                        {restaurant.category ||
                          restaurant.cuisine ||
                          "Multi Cuisine"}
                      </span>

                      {restaurant.subcategory && (
                        <>
                          <span className="dot">â€¢</span>

                          <span>
                            {restaurant.subcategory}
                          </span>
                        </>
                      )}

                    </div>

                    <div className="home-card-details">

                      <span>
                        <FaClock />
                        {restaurant.time || "25-30 min"}
                      </span>

                      <span>
                        <FaMotorcycle />
                        {restaurant.delivery ||
                          "Free Delivery"}
                      </span>

                      <span>
                        <FaMapMarkerAlt />
                        {restaurant.location || "Nearby"}
                      </span>

                    </div>

                    <button
                      type="button"
                      className="view-menu-btn"
                      onClick={(event) => {
                        event.stopPropagation();
                        handleRestaurantClick(
                          restaurant._id
                        );
                      }}
                    >
                      VIEW MENU
                      <FaArrowRight />
                    </button>

                  </div>

                </div>

              ))}

            </div>

          ) : (

            <div className="restaurant-empty">

              <div>ðŸ½ï¸</div>

              <h3>No restaurants available</h3>

              <p>
                Please add restaurants from the Admin Panel.
              </p>

              <button
                type="button"
                onClick={() => navigate("/restaurants")}
              >
                Browse Restaurants
              </button>

            </div>

          )}

        </div>

      </section>

      {/* =====================================================
          APP / CTA SECTION
      ===================================================== */}

      <section className="cta-section">

        <div className="cta-container">

          <div className="cta-content">

            <span>WHY QUICKBITE?</span>

            <h2>
              Good food.
              <br />
              Great moments.
            </h2>

            <p>
              Order from your favorite restaurants and enjoy
              delicious food delivered right to your doorstep.
            </p>

            <button
              type="button"
              onClick={handleOrderNow}
            >
              START ORDERING
              <FaArrowRight />
            </button>

          </div>

          <div className="cta-visual">

            <div className="cta-circle">
              ðŸ•
            </div>

            <div className="cta-small cta-small-one">
              ðŸ”
            </div>

            <div className="cta-small cta-small-two">
              ðŸŸ
            </div>

            <div className="cta-small cta-small-three">
              ðŸ¥¤
            </div>

          </div>

        </div>

      </section>

    </div>
  );
};

export default Home;
