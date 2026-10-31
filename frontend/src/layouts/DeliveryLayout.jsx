import { Outlet, Link } from "react-router-dom";
import {
  FaHome,
  FaMotorcycle,
  FaHistory,
} from "react-icons/fa";

const DeliveryLayout = () => {
  return (
    <div className="delivery-layout">

      {/* Sidebar */}

      <aside className="delivery-sidebar">

        <div className="delivery-logo">
          🛵 Delivery Panel
        </div>

        <nav>

          <Link to="/delivery/dashboard">
            <FaHome />
            Dashboard
          </Link>

          <Link to="/delivery/assigned-orders">
            <FaMotorcycle />
            Assigned Orders
          </Link>

          <Link to="/delivery/history">
            <FaHistory />
            Delivery History
          </Link>

        </nav>

      </aside>


      {/* Content */}

      <div className="delivery-content">

        <header className="delivery-header">

          <h2>Delivery Partner</h2>

          <div>
            Delivery Partner 👤
          </div>

        </header>

        <main>
          <Outlet />
        </main>

      </div>

    </div>
  );
};

export default DeliveryLayout;