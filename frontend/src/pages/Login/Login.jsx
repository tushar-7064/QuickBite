import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

const Login = () => {
  const navigate = useNavigate();
  const { setUser, setToken } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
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

    const email = formData.email.trim();
    const password = formData.password;

    if (!email || !password) {
      setError("Please enter email and password.");
      return;
    }

    try {
      setLoading(true);

      console.log("ðŸ” Login request started");
      console.log("ðŸ“¡ API:", `${API_URL}/api/auth/login`);

      const response = await fetch(
        `${API_URL}/api/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      /*
       * Read response as text first.
       * This prevents:
       * Unexpected token '<', "<!DOCTYPE"... is not valid JSON
       */

      const responseText = await response.text();

      console.log(
        "ðŸ“¥ Backend status:",
        response.status
      );

      let data;

      try {
        data = JSON.parse(responseText);
      } catch (parseError) {
        console.error(
          "âŒ Backend returned non-JSON response:"
        );

        console.error(responseText);

        throw new Error(
          "Backend returned an invalid response. Please check that QuickBite backend is running on port 5001."
        );
      }

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Login failed."
        );
      }

      /*
       * ==========================================
       * LOGIN SUCCESS
       * ==========================================
       */

      if (!data.token) {
        throw new Error(
          "Login successful but authentication token was not received."
        );
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("quickbite_token", data.token);
      if (setToken) setToken(data.token);

      const isAdmin =
        data.user?.role === "admin" ||
        data.user?.email === "admin@quickbite.com";

      if (isAdmin) {
        localStorage.setItem("quickbiteAdmin", "true");
      }

      if (data.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("quickbite_user", JSON.stringify(data.user));
        if (setUser) setUser(data.user);
      }

      console.log("âœ… Login successful");
      console.log("ðŸ‘¤ User:", data.user);

      setSuccess(
        isAdmin
          ? "Admin login successful! Redirecting to dashboard..."
          : "Login successful! Redirecting..."
      );

      /*
       * ==========================================
       * REDIRECT
       * ==========================================
       */

      setTimeout(() => {
        if (isAdmin) {
          navigate("/admin");
        } else {
          navigate("/");
        }
      }, 700);

    } catch (error) {
      console.error(
        "âŒ Login error:",
        error
      );

      setError(
        error.message ||
        "Unable to login. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>

        {/* LOGO */}

        <div style={styles.logo}>
          ðŸ” <span>QuickBite</span>
        </div>

        {/* TITLE */}

        <h1 style={styles.title}>
          Welcome Back
        </h1>

        <p style={styles.subtitle}>
          Login to continue ordering delicious food.
        </p>

        {/* ERROR */}

        {error && (
          <div style={styles.error}>
            {error}
          </div>
        )}

        {/* SUCCESS */}

        {success && (
          <div style={styles.success}>
            {success}
          </div>
        )}

        {/* FORM */}

        <form onSubmit={handleSubmit}>

          {/* EMAIL */}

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
            required
          />

          {/* PASSWORD */}

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "17px", marginBottom: "7px" }}>
            <label style={{ ...styles.label, margin: 0 }}>
              Password
            </label>
            <Link
              to="/forgot-password"
              style={{
                color: "#ff5722",
                fontSize: "13px",
                fontWeight: "600",
                textDecoration: "none",
              }}
            >
              Forgot Password?
            </Link>
          </div>

          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            style={styles.input}
            autoComplete="current-password"
            required
          />

          {/* LOGIN BUTTON */}

          <button
            type="submit"
            disabled={loading}
            style={{
              ...styles.button,
              opacity: loading ? 0.7 : 1,
              cursor: loading
                ? "not-allowed"
                : "pointer",
            }}
          >
            {loading
              ? "Logging in..."
              : "Login"}
          </button>

        </form>

        {/* REGISTER LINK */}

        <p style={styles.registerText}>
          Don't have an account?{" "}

          <Link
            to="/register"
            style={styles.link}
          >
            Create Account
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
    maxWidth: "430px",
    background: "#ffffff",
    borderRadius: "18px",
    padding: "35px",
    boxShadow:
      "0 10px 35px rgba(0,0,0,0.10)",
    boxSizing: "border-box",
    margin: "auto",
  },

  logo: {
    textAlign: "center",
    fontSize: "28px",
    fontWeight: "700",
    color: "#ff5722",
    marginBottom: "25px",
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
    marginBottom: "25px",
    lineHeight: "1.5",
  },

  label: {
    display: "block",
    marginBottom: "7px",
    marginTop: "17px",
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
    marginTop: "25px",
    background: "#ff5722",
    color: "#fff",
    fontSize: "16px",
    fontWeight: "700",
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

  registerText: {
    textAlign: "center",
    marginTop: "23px",
    color: "#666",
    fontSize: "14px",
  },

  link: {
    color: "#ff5722",
    fontWeight: "700",
    textDecoration: "none",
  },
};

export default Login;
