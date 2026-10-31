import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaSearch,
  FaStar,
  FaShoppingCart,
  FaCheck,
  FaLeaf,
  FaTimes,
  FaUtensils,
  FaArrowRight,
} from "react-icons/fa";
import { useCartContext } from "../../context/CartContext";
import "./Menu.css";
import { getFoodImage, handleFoodImageError } from "../../utils/imageHelper";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

const Menu = () => {
  const navigate = useNavigate();

  const {
    cartItems,
    addToCart,
    cartCount,
  } = useCartContext();

  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [restaurantFilter, setRestaurantFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [subcategoryFilter, setSubcategoryFilter] = useState("");
  const [vegFilter, setVegFilter] = useState("");

  const [addedItems, setAddedItems] = useState({});

  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  // ==========================================
  // FETCH FOOD ITEMS
  // ==========================================

  const fetchFoods = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/api/food`);

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("Invalid food data received");
      }

      setFoods(data);
    } catch (err) {
      console.error("Food fetch error:", err);

      setError(
        "Unable to load menu. Please make sure the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  // ==========================================
  // TOAST
  // ==========================================

  const showToast = (message, type = "success") => {
    setToast({
      show: true,
      message,
      type,
    });

    setTimeout(() => {
      setToast({
        show: false,
        message: "",
        type: "success",
      });
    }, 3000);
  };

  // ==========================================
  // RESTAURANTS
  // ==========================================

  const restaurants = useMemo(() => {
    const restaurantList = foods
      .map((food) => {
        if (
          food.restaurant &&
          typeof food.restaurant === "object"
        ) {
          return food.restaurant?.name || "";
        }

        return (
          food.restaurant ||
          food.restaurantName ||
          ""
        );
      })
      .filter(Boolean);

    return [...new Set(restaurantList)].sort();
  }, [foods]);

  // ==========================================
  // CATEGORIES
  // ==========================================

  const categories = useMemo(() => {
    return [
      ...new Set(
        foods
          .map((food) => food.category)
          .filter(Boolean)
      ),
    ].sort();
  }, [foods]);

  // ==========================================
  // SUBCATEGORIES
  // ==========================================

  const subcategories = useMemo(() => {
    const filteredFoods = categoryFilter
      ? foods.filter(
          (food) => food.category === categoryFilter
        )
      : foods;

    return [
      ...new Set(
        filteredFoods
          .map((food) => food.subcategory)
          .filter(Boolean)
      ),
    ].sort();
  }, [foods, categoryFilter]);

  // ==========================================
  // FILTER FOOD
  // ==========================================

  const filteredFoods = useMemo(() => {
    const searchValue = search
      .trim()
      .toLowerCase();

    return foods.filter((food) => {
      const foodName = String(
        food.name || ""
      ).toLowerCase();

      const description = String(
        food.description || ""
      ).toLowerCase();

      const cuisine = String(
        food.cuisine || ""
      ).toLowerCase();

      const restaurantName =
        food.restaurant &&
        typeof food.restaurant === "object"
          ? String(
              food.restaurant?.name || ""
            ).toLowerCase()
          : String(
              food.restaurant ||
                food.restaurantName ||
                ""
            ).toLowerCase();

      const matchesSearch =
        !searchValue ||
        foodName.includes(searchValue) ||
        description.includes(searchValue) ||
        cuisine.includes(searchValue) ||
        restaurantName.includes(searchValue);

      const currentRestaurant =
        food.restaurant &&
        typeof food.restaurant === "object"
          ? food.restaurant?.name || ""
          : food.restaurant ||
            food.restaurantName ||
            "";

      const matchesRestaurant =
        !restaurantFilter ||
        currentRestaurant === restaurantFilter;

      const matchesCategory =
        !categoryFilter ||
        food.category === categoryFilter;

      const matchesSubcategory =
        !subcategoryFilter ||
        food.subcategory === subcategoryFilter;

      const matchesVeg =
        !vegFilter ||
        (vegFilter === "veg" &&
          food.isVeg === true) ||
        (vegFilter === "nonveg" &&
          food.isVeg === false);

      return (
        matchesSearch &&
        matchesRestaurant &&
        matchesCategory &&
        matchesSubcategory &&
        matchesVeg
      );
    });
  }, [
    foods,
    search,
    restaurantFilter,
    categoryFilter,
    subcategoryFilter,
    vegFilter,
  ]);

  // ==========================================
  // CLEAR FILTERS
  // ==========================================

  const clearFilters = () => {
    setSearch("");
    setRestaurantFilter("");
    setCategoryFilter("");
    setSubcategoryFilter("");
    setVegFilter("");
  };

  // ==========================================
  // FOOD ID
  // ==========================================

  const getFoodId = (food) => {
    return food?._id || food?.id;
  };

  // ==========================================
  // RESTAURANT ID
  // ==========================================

  const getRestaurantId = (food) => {
    if (food?.restaurantId) {
      return food.restaurantId;
    }

    if (
      food?.restaurant &&
      typeof food.restaurant === "object"
    ) {
      return food.restaurant?._id || "";
    }

    return food?.restaurant || "";
  };

  // ==========================================
  // RESTAURANT NAME
  // ==========================================

  const getRestaurantName = (food) => {
    if (
      food?.restaurant &&
      typeof food.restaurant === "object"
    ) {
      return (
        food.restaurant?.name ||
        "Restaurant"
      );
    }

    return (
      food?.restaurant ||
      food?.restaurantName ||
      "Restaurant"
    );
  };

  // ==========================================
  // CART QUANTITY
  // ==========================================

  const getCartQuantity = (food) => {
    const foodId = getFoodId(food);

    const existingItem = cartItems.find(
      (item) =>
        String(item.id) === String(foodId)
    );

    return existingItem
      ? Number(existingItem.quantity || 0)
      : 0;
  };

  // ==========================================
  // ADD TO CART
  // ==========================================

  const handleAddToCart = (food) => {
    const foodId = getFoodId(food);

    if (!foodId) {
      console.error(
        "Food ID is missing:",
        food
      );

      showToast(
        "Unable to add this item to cart.",
        "error"
      );

      return;
    }

    const existingQuantity =
      getCartQuantity(food);

    const item = {
      id: foodId,
      name: food.name || "Food Item",
      price: Number(food.price || 0),
      image: food.image || "",
      restaurantId: getRestaurantId(food),
      restaurant: getRestaurantName(food),
      category: food.category || "",
      subcategory: food.subcategory || "",
      cuisine: food.cuisine || "",
      quantity: 1,
    };

    addToCart(item);

    setAddedItems((previous) => ({
      ...previous,
      [foodId]: true,
    }));

    if (existingQuantity > 0) {
      showToast(
        `${food.name} quantity increased to ${
          existingQuantity + 1
        }`,
        "success"
      );
    } else {
      showToast(
        `${food.name} has been added to your cart.`,
        "success"
      );
    }

    setTimeout(() => {
      setAddedItems((previous) => ({
        ...previous,
        [foodId]: false,
      }));
    }, 1500);
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="menu-page">
        <div className="menu-loading">
          <div className="menu-loading-spinner"></div>

          <h3>
            Loading delicious food...
          </h3>

          <p>
            Please wait while we prepare the
            menu.
          </p>
        </div>
      </div>
    );
  }

  // ==========================================
  // ERROR
  // ==========================================

  if (error) {
    return (
      <div className="menu-page">
        <div className="menu-error">
          <div className="menu-error-icon">
            <FaUtensils />
          </div>

          <h2>
            Something went wrong
          </h2>

          <p>{error}</p>

          <button
            type="button"
            onClick={fetchFoods}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="menu-page">

      {/* ======================================
          ADD TO CART POPUP
      ====================================== */}

      {toast.show && (
        <div className="cart-popup-overlay">
          <div
            className={`cart-popup ${
              toast.type === "error"
                ? "cart-popup-error"
                : ""
            }`}
          >
            <button
              type="button"
              className="cart-popup-close"
              onClick={() =>
                setToast({
                  show: false,
                  message: "",
                  type: "success",
                })
              }
              aria-label="Close popup"
            >
              <FaTimes />
            </button>

            <div className="cart-popup-icon">
              {toast.type === "error" ? (
                <FaTimes />
              ) : (
                <FaCheck />
              )}
            </div>

            <div className="cart-popup-content">
              <h3>
                {toast.type === "error"
                  ? "Something went wrong"
                  : "Added to Cart!"}
              </h3>

              <p>{toast.message}</p>

              {toast.type !== "error" && (
                <button
                  type="button"
                  className="cart-popup-view-button"
                  onClick={() =>
                    navigate("/cart")
                  }
                >
                  <FaShoppingCart />
                  View Cart
                  <FaArrowRight />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ======================================
          HEADER
      ====================================== */}

      <section className="menu-header">
        <span className="menu-eyebrow">
          QUICKBITE MENU
        </span>

        <h1>Explore Our Food</h1>

        <p>
          Discover delicious food from our
          restaurants.
        </p>

        <button
          type="button"
          className="menu-cart-button"
          onClick={() => navigate("/cart")}
        >
          <FaShoppingCart />

          <span>
            View Cart
          </span>

          <b>{cartCount}</b>
        </button>
      </section>

      {/* ======================================
          FILTERS
      ====================================== */}

      <section className="menu-filter-section">
        <div className="menu-filters">

          {/* SEARCH */}

          <div className="menu-search">
            <FaSearch />

            <input
              type="text"
              placeholder="Search food..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

            {search && (
              <button
                type="button"
                className="menu-search-clear"
                onClick={() =>
                  setSearch("")
                }
                aria-label="Clear search"
              >
                <FaTimes />
              </button>
            )}
          </div>

          {/* RESTAURANT */}

          <select
            value={restaurantFilter}
            onChange={(e) =>
              setRestaurantFilter(
                e.target.value
              )
            }
          >
            <option value="">
              All Restaurants
            </option>

            {restaurants.map(
              (restaurant) => (
                <option
                  key={restaurant}
                  value={restaurant}
                >
                  {restaurant}
                </option>
              )
            )}
          </select>

          {/* CATEGORY */}

          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(
                e.target.value
              );
              setSubcategoryFilter("");
            }}
          >
            <option value="">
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

          {/* SUBCATEGORY */}

          <select
            value={subcategoryFilter}
            onChange={(e) =>
              setSubcategoryFilter(
                e.target.value
              )
            }
          >
            <option value="">
              All Subcategories
            </option>

            {subcategories.map(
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

          {/* VEG */}

          <select
            value={vegFilter}
            onChange={(e) =>
              setVegFilter(e.target.value)
            }
          >
            <option value="">
              All Food
            </option>

            <option value="veg">
              Vegetarian
            </option>

            <option value="nonveg">
              Non-Vegetarian
            </option>
          </select>

          {/* CLEAR */}

          {(search ||
            restaurantFilter ||
            categoryFilter ||
            subcategoryFilter ||
            vegFilter) && (
            <button
              type="button"
              className="clear-filter-button"
              onClick={clearFilters}
            >
              <FaTimes />
              Clear
            </button>
          )}

        </div>
      </section>

      {/* ======================================
          RESULT COUNT
      ====================================== */}

      <div className="menu-result-count">

        <span>
          Showing{" "}
          <strong>
            {filteredFoods.length}
          </strong>{" "}
          {filteredFoods.length === 1
            ? "food item"
            : "food items"}
        </span>

        {cartCount > 0 && (
          <button
            type="button"
            className="menu-result-cart"
            onClick={() =>
              navigate("/cart")
            }
          >
            <FaShoppingCart />

            {cartCount}{" "}
            {cartCount === 1
              ? "item"
              : "items"}{" "}
            in cart

            <FaArrowRight />
          </button>
        )}

      </div>

      {/* ======================================
          FOOD GRID
      ====================================== */}

      {filteredFoods.length > 0 ? (
        <div className="menu-grid">

          {filteredFoods.map((food) => {
            const foodId =
              getFoodId(food);

            const isAdded =
              Boolean(
                addedItems[foodId]
              );

            const cartQuantity =
              getCartQuantity(food);

            const image = getFoodImage(food);

            const restaurantName =
              getRestaurantName(food);

            return (
              <article
                className="menu-food-card"
                key={foodId}
              >

                {/* IMAGE */}

                <div className="menu-food-image">

                  <img
                    src={image}
                    alt={
                      food.name ||
                      "Food"
                    }
                    loading="eager"
                    decoding="async"
                    onError={(e) => {
                      handleFoodImageError(e, food);
                    }}
                  />

                  {/* VEG */}

                  {food.isVeg === true && (
                    <span className="menu-veg-badge">
                      <FaLeaf />
                      VEG
                    </span>
                  )}

                  {/* CART QUANTITY */}

                  {cartQuantity > 0 && (
                    <span className="menu-cart-quantity">
                      {cartQuantity} in cart
                    </span>
                  )}

                </div>

                {/* CONTENT */}

                <div className="menu-food-content">

                  <div className="menu-food-top">

                    <h3
                      title={food.name}
                    >
                      {food.name}
                    </h3>

                    {food.rating !==
                      undefined &&
                      food.rating !==
                        null && (
                        <span className="menu-rating">
                          <FaStar />
                          {Number(
                            food.rating
                          ).toFixed(1)}
                        </span>
                      )}

                  </div>

                  {/* RESTAURANT */}

                  <div className="menu-restaurant">
                    {restaurantName}
                  </div>

                  {/* CATEGORY */}

                  {(food.category ||
                    food.subcategory) && (
                    <div className="menu-tags">

                      {food.category && (
                        <span>
                          {food.category}
                        </span>
                      )}

                      {food.category &&
                        food.subcategory && (
                          <b>â€¢</b>
                        )}

                      {food.subcategory && (
                        <span>
                          {
                            food.subcategory
                          }
                        </span>
                      )}

                    </div>
                  )}

                  {/* DESCRIPTION */}

                  {food.description && (
                    <p className="menu-description">
                      {food.description}
                    </p>
                  )}

                  {/* BOTTOM */}

                  <div className="menu-food-bottom">

                    <div className="menu-price">
                      â‚¹
                      {Number(
                        food.price || 0
                      ).toFixed(0)}
                    </div>

                    <button
                      type="button"
                      className={`menu-add-button ${
                        isAdded
                          ? "menu-add-button-added"
                          : ""
                      }`}
                      onClick={() =>
                        handleAddToCart(
                          food
                        )
                      }
                    >
                      {isAdded ? (
                        <>
                          <FaCheck />
                          Added
                        </>
                      ) : (
                        <>
                          <FaShoppingCart />
                          Add to Cart
                        </>
                      )}
                    </button>

                  </div>

                </div>

              </article>
            );
          })}

        </div>
      ) : (
        <div className="menu-empty">

          <div className="menu-empty-icon">
            <FaSearch />
          </div>

          <h2>
            No food items found
          </h2>

          <p>
            Try changing your search or
            filters to find something
            delicious.
          </p>

          <button
            type="button"
            onClick={clearFilters}
          >
            Clear Filters
          </button>

        </div>
      )}

    </div>
  );
};

export default Menu;
