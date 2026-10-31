
import { FaHeart, FaShoppingCart, FaStar } from "react-icons/fa";
import { useState } from "react";
import { getFoodImage } from "../../utils/imageHelper";
import "./FoodCard.css";

const FoodCard = ({ food, onAddToCart, onWishlist }) => {
  const [liked, setLiked] = useState(false);

  // Default food data for testing
  const defaultFood = {
    id: 1,
    name: "Delicious Pizza",
    description: "Freshly prepared pizza with delicious toppings.",
    price: 299,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600",
  };

  const item = food || defaultFood;

  const handleWishlist = () => {
    setLiked(!liked);

    if (onWishlist) {
      onWishlist(item);
    }
  };

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(item);
    } else {
      console.log("Added to cart:", item);
    }
  };

  return (
    <div className="food-card">

      {/* Food Image */}
      <div className="food-card-image-container">

        <img
          src={getFoodImage(item.name, item.image)}
          alt={item.name}
          className="food-card-image"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/pizza.png";
          }}
        />

        {/* Wishlist */}
        <button
          className={`food-wishlist ${liked ? "liked" : ""
            }`}
          onClick={handleWishlist}
          aria-label="Add to wishlist"
        >
          <FaHeart />
        </button>

      </div>

      {/* Food Information */}
      <div className="food-card-content">

        <div className="food-card-title-row">

          <h3>
            {item.name}
          </h3>

          <div className="food-rating">
            <FaStar />
            <span>
              {item.rating || "4.5"}
            </span>
          </div>

        </div>

        <p className="food-description">
          {item.description}
        </p>

        <div className="food-card-bottom">

          <div className="food-price">
            ₹{item.price}
          </div>

          <button
            className="add-cart-btn"
            onClick={handleAddToCart}
          >
            <FaShoppingCart />
            Add
          </button>

        </div>

      </div>

    </div>
  );
};

export default FoodCard;

