import { useState, useEffect } from "react";
import { Outlet, NavLink, useNavigate, useLocation } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUsers,
  FaStore,
  FaUtensils,
  FaShoppingBag,
  FaTicketAlt,
  FaChartBar,
  FaSignOutAlt,
  FaBars,
  FaTimes,
} from "react-icons/fa";

import "./AdminLayout.css";

const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Close sidebar on route change on mobile
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  // Prevent background scroll when mobile sidebar drawer is open
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [sidebarOpen]);

  const handleLogout = () => {
    localStorage.removeItem("quickbiteAdmin");
    localStorage.removeItem("admin_token");
    navigate("/admin/login");
  };

  return (
    <div className="admin-layout">

      {/* Backdrop overlay for mobile screens */}
      <div
        className={`admin-sidebar-backdrop ${sidebarOpen ? "active" : ""}`}
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />

      {/* =========================================
          SIDEBAR
      ========================================= */}
      <aside className={`admin-sidebar ${sidebarOpen ? "open" : ""}`}>

        {/* Logo */}
        <div className="admin-logo">
          <div className="admin-logo-brand">
            <div className="admin-logo-icon">🍔</div>

            <div>
              <h2>QuickBite</h2>
              <span>ADMIN PANEL</span>
            </div>
          </div>

          <button
            type="button"
            className="admin-sidebar-close-btn"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close Menu"
          >
            <FaTimes />
          </button>
        </div>

        {/* Navigation */}
        <nav className="admin-nav">

          <p className="admin-nav-title">
            MAIN MENU
          </p>

          <NavLink
            to="/admin"
            end
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `admin-nav-link ${isActive ? "active" : ""}`
            }
          >
            <FaTachometerAlt />
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/admin/customers"
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `admin-nav-link ${isActive ? "active" : ""}`
            }
          >
            <FaUsers />
            <span>Customers</span>
          </NavLink>

          <NavLink
            to="/admin/restaurants"
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `admin-nav-link ${isActive ? "active" : ""}`
            }
          >
            <FaStore />
            <span>Restaurants</span>
          </NavLink>

          <NavLink
            to="/admin/menu"
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `admin-nav-link ${isActive ? "active" : ""}`
            }
          >
            <FaUtensils />
            <span>Food Items</span>
          </NavLink>

          <NavLink
            to="/admin/orders"
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `admin-nav-link ${isActive ? "active" : ""}`
            }
          >
            <FaShoppingBag />
            <span>Orders</span>
          </NavLink>

          <NavLink
            to="/admin/coupons"
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `admin-nav-link ${isActive ? "active" : ""}`
            }
          >
            <FaTicketAlt />
            <span>Coupons</span>
          </NavLink>

          <NavLink
            to="/admin/reports"
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `admin-nav-link ${isActive ? "active" : ""}`
            }
          >
            <FaChartBar />
            <span>Reports</span>
          </NavLink>

        </nav>

        {/* Admin Bottom */}
        <div className="admin-sidebar-bottom">

          <div className="admin-profile">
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
            className="admin-logout"
            onClick={handleLogout}
          >
            <FaSignOutAlt />
            <span>Logout</span>
          </button>

        </div>

      </aside>


      {/* =========================================
          MAIN CONTENT
      ========================================= */}
      <div className="admin-content">

        <header className="admin-header">

          <div className="admin-header-left">
            <button
              type="button"
              className="admin-menu-toggle-btn"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle navigation menu"
            >
              {sidebarOpen ? <FaTimes /> : <FaBars />}
            </button>

            <div>
              <h2>Admin Panel</h2>
              <p>QuickBite Management System</p>
            </div>
          </div>

          <div className="admin-user">

            <div className="admin-header-avatar">
              A
            </div>

            <div className="admin-user-info">
              <strong>Administrator</strong>
              <span>Admin</span>
            </div>

          </div>

        </header>


        <main className="admin-main-content">
          <Outlet />
        </main>

      </div>

    </div>
  );
};

export default AdminLayout;