
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUserShield } from "react-icons/fa";

import Input from "../../../components/Input/Input";
import Button from "../../../components/Button/Button";

import "./AdminRegister.css";

const AdminRegister = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    // Temporary frontend registration
    localStorage.setItem(
      "user",
      JSON.stringify({
        name: formData.name,
        email: formData.email,
        role: "admin",
      })
    );

    alert("Admin account created successfully!");

    navigate("/admin/login");
  };

  return (
    <div className="admin-register-page">
      <div className="admin-register-card">

        <div className="admin-register-icon">
          <FaUserShield />
        </div>

        <h1>Admin Registration</h1>

        <p>
          Create an administrator account.
        </p>

        <form onSubmit={handleSubmit}>

          <Input
            label="Full Name"
            name="name"
            type="text"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />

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
            placeholder="Create password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <Input
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            placeholder="Confirm password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />

          <Button
            type="submit"
            size="large"
            fullWidth
          >
            Create Admin Account
          </Button>

        </form>

        <div className="admin-register-footer">

          <span>
            Already have an admin account?
          </span>

          <Link to="/admin/login">
            Login as Admin
          </Link>

        </div>

      </div>
    </div>
  );
};

export default AdminRegister;

