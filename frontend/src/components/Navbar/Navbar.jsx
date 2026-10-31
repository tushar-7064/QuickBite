import { useState, useRef, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FaShoppingCart,
  FaUser,
  FaBars,
  FaSignOutAlt,
  FaChevronDown,
  FaShoppingBag,
  FaUserCircle,
} from "react-icons/fa";

import { useCartContext } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const { cartCount } = useCartContext();
  const { user, isAuthenticated, logout } = useAuth();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    setDropdownOpen(false);
    logout();
    navigate("/login");
  };

  const displayName = user?.name
    ? user.name.split(" ")[0]
    : "Profile";

  const initialLetter = user?.name
    ? user.name.trim().charAt(0).toUpperCase()
    : "U";

  return (
    <nav className="navbar">
      <div className="container">
        {/* LOGO */}
        <Link to="/" className="logo">
          🍔 QuickBite
        </Link>

        {/* NAV LINKS */}
        <div className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>

          <NavLink to="/restaurants">
            Restaurants
          </NavLink>

          {isAuthenticated && (
            <NavLink to="/orders">
              My Orders
            </NavLink>
          )}

          <NavLink to="/about">
            About
          </NavLink>

          <NavLink to="/contact">
            Contact
          </NavLink>
        </div>

        {/* ACTIONS */}
        <div className="nav-actions">
          {/* CART */}
          <Link
            to="/cart"
            className="icon-btn cart-btn"
            aria-label="Cart"
          >
            <FaShoppingCart />
            {cartCount > 0 && (
              <span className="cart-count">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>

          {/* LOGIN / USER PROFILE DROPDOWN */}
          {isAuthenticated ? (
            <div className="navbar-user-menu" ref={dropdownRef}>
              <button
                type="button"
                className={`navbar-profile-btn ${dropdownOpen ? "active" : ""}`}
                onClick={() => setDropdownOpen((prev) => !prev)}
                aria-expanded={dropdownOpen}
                aria-label="User account menu"
              >
                <span className="navbar-avatar-circle">
                  {initialLetter}
                </span>
                <span className="navbar-user-name">{displayName}</span>
                <FaChevronDown
                  className={`navbar-chevron ${dropdownOpen ? "rotate" : ""}`}
                />
              </button>

              {/* DROPDOWN MENU */}
              {dropdownOpen && (
                <div className="navbar-dropdown">
                  <div className="dropdown-user-info">
                    <p className="dropdown-name">{user?.name || "Customer"}</p>
                    <p className="dropdown-email">{user?.email || ""}</p>
                  </div>

                  <div className="dropdown-divider"></div>

                  <Link
                    to="/profile"
                    className="dropdown-item"
                    onClick={() => setDropdownOpen(false)}
                  >
                    <FaUserCircle className="dropdown-icon" />
                    <span>My Profile</span>
                  </Link>

                  <Link
                    to="/orders"
                    className="dropdown-item"
                    onClick={() => setDropdownOpen(false)}
                  >
                    <FaShoppingBag className="dropdown-icon" />
                    <span>My Orders</span>
                  </Link>

                  <div className="dropdown-divider"></div>

                  <button
                    type="button"
                    className="dropdown-item dropdown-logout"
                    onClick={handleLogout}
                  >
                    <FaSignOutAlt className="dropdown-icon" />
                    <span>Log Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="login-btn">
              <FaUser />
              Login
            </Link>
          )}

          {/* MOBILE MENU */}
          <button
            type="button"
            className="menu-btn"
            aria-label="Open menu"
          >
            <FaBars />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;