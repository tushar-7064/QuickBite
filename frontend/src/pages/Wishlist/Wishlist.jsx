import { useState } from "react";
import FoodCard from "../../components/FoodCard/FoodCard";
import "./Wishlist.css";

const Wishlist = () => {
  const [foods] = useState([
    {
      id: 1,
      name: "Cheese Burger",
      image: "/foods/burger.jpg",
      price: 249,
      rating: 4.7,
      category: "Burger",
    },
    {
      id: 2,
      name: "Veg Pizza",
      image: "/foods/pizza.jpg",
      price: 399,
      rating: 4.6,
      category: "Pizza",
    },
  ]);

  return (
    <div className="wishlist-page">
      <div className="wishlist-container">
        <h1>My Wishlist ❤️</h1>

        <div className="wishlist-grid">
          {foods.map((food) => (
            <FoodCard
              key={food.id}
              food={food}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;