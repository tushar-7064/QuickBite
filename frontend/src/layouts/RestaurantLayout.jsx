import { Outlet, Link } from "react-router-dom";
import {
  FaHome,
  FaPlus,
  FaUtensils,
  FaShoppingBag,
} from "react-icons/fa";

const RestaurantLayout = () => {
  return (
    <div className="restaurant-layout">

      {/* Sidebar */}

      <aside className="restaurant-sidebar">

        <div className="restaurant-logo">
          🍴 Restaurant Panel
        </div>

        <nav>

          <Link to="/restaurant/dashboard">
            <FaHome />
            Dashboard
          </Link>

          <Link to="/restaurant/add-food">
            <FaPlus />
            Add Food
          </Link>

          <Link to="/restaurant/manage-food">
            <FaUtensils />
            Manage Food
          </Link>

          <Link to="/restaurant/orders">
            <FaShoppingBag />
            Orders
          </Link>

        </nav>

      </aside>


      {/* Content */}

      <div className="restaurant-content">

        <header className="restaurant-header">

          <h2>Restaurant Panel</h2>

          <div>
            Restaurant Owner 👤
          </div>

        </header>

        <main>
          <Outlet />
        </main>

      </div>

    </div>
  );
};

export default RestaurantLayout;