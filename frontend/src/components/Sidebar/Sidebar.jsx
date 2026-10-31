import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaUtensils,
  FaShoppingBag,
  FaUsers,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
  FaTimes,
} from "react-icons/fa";

import "./Sidebar.css";

const Sidebar = ({ isOpen, onClose, role = "customer" }) => {
  const customerLinks = [
    {
      name: "Home",
      path: "/",
      icon: <FaHome />,
    },
    {
      name: "Restaurants",
      path: "/restaurants",
      icon: <FaUtensils />,
    },
    {
      name: "Orders",
      path: "/orders",
      icon: <FaShoppingBag />,
    },
    {
      name: "Profile",
      path: "/profile",
      icon: <FaUsers />,
    },
  ];

  const adminLinks = [
    {
      name: "Dashboard",
      path: "/admin/dashboard",
      icon: <FaHome />,
    },
    {
      name: "Users",
      path: "/admin/users",
      icon: <FaUsers />,
    },
    {
      name: "Restaurants",
      path: "/admin/restaurants",
      icon: <FaUtensils />,
    },
    {
      name: "Orders",
      path: "/admin/orders",
      icon: <FaShoppingBag />,
    },
    {
      name: "Reports",
      path: "/admin/reports",
      icon: <FaChartBar />,
    },
    {
      name: "Settings",
      path: "/admin/settings",
      icon: <FaCog />,
    },
  ];

  const links = role === "admin" ? adminLinks : customerLinks;

  return (
    <>
      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={onClose}
        />
      )}

      <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-header">
          <h2>
            🍔 AI Food
          </h2>

          <button
            className="sidebar-close"
            onClick={onClose}
          >
            <FaTimes />
          </button>
        </div>

        <nav className="sidebar-nav">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={onClose}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <span className="sidebar-icon">
                {link.icon}
              </span>

              <span>{link.name}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="logout-button">
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;