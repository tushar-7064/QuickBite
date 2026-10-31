import {
  FaBars,
  FaBell,
  FaSignOutAlt,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

import "./AdminHeader.css";

const AdminHeader = ({ onMenuClick }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("quickbiteAdmin");
    navigate("/admin/login");
  };

  return (
    <header className="admin-header">
      <div className="admin-header-left">
        <button
          type="button"
          className="admin-menu-button"
          onClick={onMenuClick}
        >
          <FaBars />
        </button>

        <div>
          <h2>QuickBite Admin</h2>
          <span>Management Dashboard</span>
        </div>
      </div>

      <div className="admin-header-right">
        <button
          type="button"
          className="admin-notification-button"
          title="Notifications"
        >
          <FaBell />
          <span></span>
        </button>

        <div className="admin-header-user">
          <div className="admin-header-avatar">
            A
          </div>

          <div className="admin-header-user-info">
            <strong>Administrator</strong>
            <span>Admin</span>
          </div>
        </div>

        <button
          type="button"
          className="admin-header-logout"
          onClick={handleLogout}
          title="Logout"
        >
          <FaSignOutAlt />
        </button>
      </div>
    </header>
  );
};

export default AdminHeader;