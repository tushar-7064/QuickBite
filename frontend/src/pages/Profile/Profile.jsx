import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaSignOutAlt,
  FaShoppingBag,
  FaCheckCircle,
  FaStore,
} from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import "./Profile.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

const Profile = () => {
  const navigate = useNavigate();
  const { user: authUser, logout, isAuthenticated } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Sync state with authenticated user
  useEffect(() => {
    const token =
      localStorage.getItem("token") ||
      localStorage.getItem("quickbite_token");

    if (!token && !isAuthenticated) {
      navigate("/login");
      return;
    }

    // Initialize with auth context or localStorage user
    const localUser =
      authUser ||
      JSON.parse(
        localStorage.getItem("user") ||
          localStorage.getItem("quickbite_user") ||
          "{}"
      );

    if (localUser) {
      setFormData({
        name: localUser.name || "",
        email: localUser.email || "",
        phone: localUser.phone || "",
      });
    }

    // Fetch fresh profile from backend
    const fetchProfile = async () => {
      try {
        const response = await fetch(`${API_URL}/api/auth/me`, {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        });

        if (response.ok) {
          const data = await response.json();
          if (data?.user) {
            setFormData({
              name: data.user.name || "",
              email: data.user.email || "",
              phone: data.user.phone || "",
            });
            // Keep local user updated
            localStorage.setItem("user", JSON.stringify(data.user));
            localStorage.setItem("quickbite_user", JSON.stringify(data.user));
          }
        }
      } catch (err) {
        console.error("Profile fetch error:", err);
      }
    };

    if (token) {
      fetchProfile();
    }
  }, [authUser, isAuthenticated, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setSuccessMsg("");
    setErrorMsg("");

    const token =
      localStorage.getItem("token") ||
      localStorage.getItem("quickbite_token");

    if (!token) {
      setErrorMsg("Session expired. Please log in again.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/auth/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          phone: formData.phone.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to update profile.");
      }

      setSuccessMsg("Profile updated successfully!");

      // Update storage
      if (data.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("quickbite_user", JSON.stringify(data.user));
      }
    } catch (err) {
      console.error("Profile update error:", err);
      setErrorMsg(err.message || "Failed to update profile.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to log out of QuickBite?")) {
      logout();
      navigate("/login");
    }
  };

  const initialLetter = formData.name
    ? formData.name.trim().charAt(0).toUpperCase()
    : "U";

  return (
    <div className="profile-page">
      <div className="profile-card">
        {/* AVATAR HEADER */}
        <div className="profile-header-area">
          <div className="profile-avatar">{initialLetter}</div>
          <h1>{formData.name || "My Account"}</h1>
          <p className="profile-email-badge">{formData.email}</p>
        </div>

        {/* FEEDBACK ALERTS */}
        {successMsg && (
          <div className="profile-alert success">
            <FaCheckCircle />
            <span>{successMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div className="profile-alert error">
            <span>âš ï¸ {errorMsg}</span>
          </div>
        )}

        {/* EDIT PROFILE FORM */}
        <form onSubmit={handleUpdateProfile} className="profile-form">
          <div className="profile-field">
            <label>
              <FaUser className="field-icon" />
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your full name"
              required
            />
          </div>

          <div className="profile-field">
            <label>
              <FaEnvelope className="field-icon" />
              Email Address (Account ID)
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              disabled
              className="disabled-input"
              title="Email address cannot be changed"
            />
            <span className="field-hint">Email is linked to your account.</span>
          </div>

          <div className="profile-field">
            <label>
              <FaPhone className="field-icon" />
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="e.g. 9876543210"
            />
          </div>

          <button
            type="submit"
            className="profile-save-btn"
            disabled={loading}
          >
            {loading ? "Saving Changes..." : "Save Changes"}
          </button>
        </form>

        {/* QUICK NAVIGATION */}
        <div className="profile-quick-links">
          <Link to="/orders" className="quick-link-btn">
            <FaShoppingBag />
            <span>My Orders</span>
          </Link>

          <Link to="/restaurants" className="quick-link-btn">
            <FaStore />
            <span>Browse Restaurants</span>
          </Link>
        </div>

        {/* PROMINENT LOGOUT BUTTON */}
        <div className="profile-logout-section">
          <button
            type="button"
            className="profile-logout-btn"
            onClick={handleLogout}
          >
            <FaSignOutAlt />
            <span>Log Out of QuickBite</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
