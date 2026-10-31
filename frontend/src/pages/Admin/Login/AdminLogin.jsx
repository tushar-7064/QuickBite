
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUserShield } from "react-icons/fa";

import Input from "../../../components/Input/Input";
import Button from "../../../components/Button/Button";

import "./AdminLogin.css";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Temporary frontend authentication
    localStorage.setItem(
      "user",
      JSON.stringify({
        email: formData.email,
        role: "admin",
      })
    );

    alert("Admin login successful!");

    navigate("/admin/dashboard");
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">

        <div className="admin-login-icon">
          <FaUserShield />
        </div>

        <h1>Admin Login</h1>

        <p>
          Login to manage your AI Food Delivery platform.
        </p>

        <form onSubmit={handleSubmit}>

          <Input
            label="Admin Email"
            name="email"
            type="email"
            placeholder="Enter admin email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <Input
            label="Password"
            name="password"
            type="password"
            placeholder="Enter admin password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <Button
            type="submit"
            size="large"
            fullWidth
          >
            Login as Admin
          </Button>

        </form>

        <div className="admin-login-footer">
          <span>Don't have an admin account?</span>

          <Link to="/admin/register">
            Register Admin
          </Link>
        </div>

        <div className="back-home">
          <Link to="/">
            ← Back to Food Delivery
          </Link>
        </div>

      </div>
    </div>
  );
};

export default AdminLogin;
