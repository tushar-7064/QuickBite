import "./Category.css";

import {
  FaPizzaSlice,
  FaHamburger,
  FaIceCream,
  FaCoffee,
  FaFish,
} from "react-icons/fa";

import { GiNoodles, GiChickenOven } from "react-icons/gi";

const categories = [
  {
    id: 1,
    name: "Pizza",
    icon: <FaPizzaSlice />,
    color: "#FFE5E5",
  },
  {
    id: 2,
    name: "Burger",
    icon: <FaHamburger />,
    color: "#FFF3D6",
  },
  {
    id: 3,
    name: "Noodles",
    icon: <GiNoodles />,
    color: "#EAF7FF",
  },
  {
    id: 4,
    name: "Chicken",
    icon: <GiChickenOven />,
    color: "#FFF0E5",
  },
  {
    id: 5,
    name: "Sea Food",
    icon: <FaFish />,
    color: "#E7FFF8",
  },
  {
    id: 6,
    name: "Desserts",
    icon: <FaIceCream />,
    color: "#FFF0F7",
  },
  {
    id: 7,
    name: "Coffee",
    icon: <FaCoffee />,
    color: "#F5F0FF",
  },
];

const Category = () => {
  return (
    <section className="category-section">

      <div className="category-header">
        <h2>Browse by Category</h2>
        <p>
          Choose your favorite food category and discover delicious meals
          powered by AI recommendations.
        </p>
      </div>

      <div className="category-grid">
        {categories.map((category) => (
          <div
            className="category-card"
            key={category.id}
            style={{ background: category.color }}
          >
            <div className="category-icon">
              {category.icon}
            </div>

            <h3>{category.name}</h3>
          </div>
        ))}
      </div>

    </section>
  );
};

export default Category;