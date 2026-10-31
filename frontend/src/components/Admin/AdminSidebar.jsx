import { NavLink, useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaStore,
  FaUtensils,
  FaShoppingBag,
  FaUsers,
  FaBirthdayCake,
  FaConciergeBell,
  FaSignOutAlt,
  FaTimes,
} from "react-icons/fa";

import "./AdminSidebar.css";

const AdminSidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  const menuItems = [
    {
      title: "Dashboard",
      path: "/admin",
      icon: <FaTachometerAlt />,
    },
    {
      title: "Restaurants",
      path: "/admin/restaurants",
      icon: <FaStore />,
    },
    {
      title: "Food Items",
      path: "/admin/menu",
      icon: <FaUtensils />,
    },
    {
      title: "Orders",
      path: "/admin/orders",
      icon: <FaShoppingBag />,
    },
    {
      title: "Customers",
      path: "/admin/customers",
      icon: <FaUsers />,
    },
    {
      title: "Birthday Bookings",
      path: "/admin/birthday-bookings",
      icon: <FaBirthdayCake />,
    },
    {
      title: "Catering Bookings",
      path: "/admin/catering-bookings",
      icon: <FaConciergeBell />,
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("quickbiteAdmin");
    navigate("/admin/login");
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="admin-sidebar-overlay"
          onClick={onClose}
        ></div>
      )}

      <aside
        className={`admin-sidebar ${
          isOpen ? "admin-sidebar-open" : ""
        }`}
      >
        {/* Logo */}
        <div className="admin-sidebar-logo">
          <div className="admin-sidebar-logo-icon">🍔</div>

          <div className="admin-sidebar-logo-text">
            <h2>QuickBite</h2>
            <span>ADMIN PANEL</span>
          </div>

          <button
            type="button"
            className="admin-sidebar-close"
            onClick={onClose}
          >
            <FaTimes />
          </button>
        </div>

        {/* Navigation */}
        <nav className="admin-sidebar-nav">
          <p className="admin-sidebar-section-title">
            MAIN MENU
          </p>

          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/admin"}
              className={({ isActive }) =>
                `admin-sidebar-link ${
                  isActive ? "active" : ""
                }`
              }
              onClick={onClose}
            >
              <span className="admin-sidebar-link-icon">
                {item.icon}
              </span>

              <span>{item.title}</span>
            </NavLink>
          ))}
        </nav>

        {/* Bottom */}
        <div className="admin-sidebar-bottom">
          <div className="admin-sidebar-admin-info">
            <div className="admin-avatar">
              A
            </div>

            <div>
              <strong>Administrator</strong>
              <span>Admin Account</span>
            </div>
          </div>

          <button
            type="button"
            className="admin-logout-button"
            onClick={handleLogout}
          >
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;