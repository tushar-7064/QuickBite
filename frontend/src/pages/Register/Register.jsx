import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // -------------------------------------------------
    // VALIDATION
    // -------------------------------------------------

    if (
      !formData.name ||
      !formData.email ||
      !formData.password
    ) {
      setError(
        "Name, email and password are required."
      );

      return;
    }

    if (formData.password.length < 6) {
      setError(
        "Password must be at least 6 characters."
      );

      return;
    }

    if (
      formData.password !==
      formData.confirmPassword
    ) {
      setError(
        "Passwords do not match."
      );

      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${API_URL}/api/auth/register`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            password: formData.password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
            "Registration failed."
        );
      }

      setSuccess(
        "Account created successfully!"
      );

      // -------------------------------------------------
      // REDIRECT TO LOGIN
      // -------------------------------------------------

      setTimeout(() => {
        navigate("/login");
      }, 1000);
    } catch (error) {
      console.error(
        "âŒ Registration error:",
        error
      );

      setError(
        error.message ||
          "Unable to create account."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.logo}>
          ðŸ” <span>QuickBite</span>
        </div>

        <h1 style={styles.title}>
          Create Account
        </h1>

        <p style={styles.subtitle}>
          Create your QuickBite account and start ordering.
        </p>

        {error && (
          <div style={styles.error}>
            {error}
          </div>
        )}

        {success && (
          <div style={styles.success}>
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <label style={styles.label}>
            Full Name
          </label>

          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            style={styles.input}
            autoComplete="name"
          />

          <label style={styles.label}>
            Email
          </label>

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            style={styles.input}
            autoComplete="email"
          />

          <label style={styles.label}>
            Phone Number
          </label>

          <input
            type="tel"
            name="phone"
            placeholder="Enter phone number"
            value={formData.phone}
            onChange={handleChange}
            style={styles.input}
            autoComplete="tel"
          />

          <label style={styles.label}>
            Password
          </label>

          <input
            type="password"
            name="password"
            placeholder="Create password"
            value={formData.password}
            onChange={handleChange}
            style={styles.input}
            autoComplete="new-password"
          />

          <label style={styles.label}>
            Confirm Password
          </label>

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm password"
            value={formData.confirmPassword}
            onChange={handleChange}
            style={styles.input}
            autoComplete="new-password"
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              ...styles.button,
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading
              ? "Creating Account..."
              : "Create Account"}
          </button>
        </form>

        <p style={styles.loginText}>
          Already have an account?{" "}
          <Link
            to="/login"
            style={styles.link}
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f7f7f7",
    padding: "100px 15px 40px",
    boxSizing: "border-box",
    fontFamily:
      "Arial, Helvetica, sans-serif",
  },

  card: {
    width: "100%",
    maxWidth: "450px",
    background: "#ffffff",
    borderRadius: "18px",
    padding: "35px",
    boxSizing: "border-box",
    margin: "auto",
    boxShadow:
      "0 10px 35px rgba(0,0,0,0.10)",
  },

  logo: {
    textAlign: "center",
    fontSize: "28px",
    fontWeight: "700",
    color: "#ff5722",
    marginBottom: "20px",
  },

  title: {
    textAlign: "center",
    margin: "0 0 8px",
    fontSize: "30px",
    color: "#222",
  },

  subtitle: {
    textAlign: "center",
    color: "#777",
    fontSize: "15px",
    marginBottom: "20px",
    lineHeight: "1.5",
  },

  label: {
    display: "block",
    marginBottom: "7px",
    marginTop: "14px",
    fontSize: "14px",
    fontWeight: "600",
    color: "#333",
  },

  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "13px 14px",
    border: "1px solid #ddd",
    borderRadius: "9px",
    fontSize: "15px",
    outline: "none",
  },

  button: {
    width: "100%",
    border: "none",
    borderRadius: "9px",
    padding: "14px",
    marginTop: "24px",
    background: "#ff5722",
    color: "#fff",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
  },

  error: {
    background: "#ffe8e8",
    color: "#d60000",
    padding: "11px 13px",
    borderRadius: "8px",
    fontSize: "14px",
    marginBottom: "10px",
  },

  success: {
    background: "#e7f8ed",
    color: "#16803c",
    padding: "11px 13px",
    borderRadius: "8px",
    fontSize: "14px",
    marginBottom: "10px",
  },

  loginText: {
    textAlign: "center",
    marginTop: "22px",
    color: "#666",
    fontSize: "14px",
  },

  link: {
    color: "#ff5722",
    fontWeight: "700",
    textDecoration: "none",
  },
};

export default Register;
