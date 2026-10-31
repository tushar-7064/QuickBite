import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminLogin.css";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    const normalizedEmail = email.trim().toLowerCase();
    const adminEmail = "admin@quickbite.com";
    const adminPassword = "admin123";

    try {
      setLoading(true);

      // Attempt API login
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: normalizedEmail,
          password,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success && data.token) {
        localStorage.setItem("quickbiteAdmin", "true");
        localStorage.setItem("token", data.token);
        localStorage.setItem("quickbite_token", data.token);
        if (data.user) {
          localStorage.setItem("user", JSON.stringify(data.user));
          localStorage.setItem("quickbite_user", JSON.stringify(data.user));
        }
        navigate("/admin", { replace: true });
        return;
      }

      // Fallback check for offline / preset admin credentials
      if (
        normalizedEmail === adminEmail &&
        password === adminPassword
      ) {
        localStorage.setItem("quickbiteAdmin", "true");
        localStorage.setItem("user", JSON.stringify({
          name: "Administrator",
          email: adminEmail,
          role: "admin",
        }));
        navigate("/admin", { replace: true });
        return;
      }

      setError(data.message || "Invalid admin email or password.");
    } catch (err) {
      console.warn("Backend auth failed, checking preset credentials:", err);
      if (
        normalizedEmail === adminEmail &&
        password === adminPassword
      ) {
        localStorage.setItem("quickbiteAdmin", "true");
        localStorage.setItem("user", JSON.stringify({
          name: "Administrator",
          email: adminEmail,
          role: "admin",
        }));
        navigate("/admin", { replace: true });
      } else {
        setError("Invalid admin email or password.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">

        <div className="admin-login-logo">
          <div className="admin-logo-icon">ðŸ”</div>

          <div>
            <h1>QuickBite</h1>
            <span>ADMIN PANEL</span>
          </div>
        </div>

        <div className="admin-login-heading">
          <h2>Welcome Back</h2>
          <p>
            Sign in to manage your QuickBite platform.
          </p>
        </div>

        <form onSubmit={handleLogin}>

          <div className="admin-form-group">
            <label>Email Address</label>

            <input
              type="email"
              placeholder="admin@quickbite.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="admin-form-group">
            <label>Password</label>

            <div className="admin-password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="admin-password-toggle"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {error && (
            <div className="admin-login-error">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="admin-login-button"
          >
            Sign In to Admin Panel
          </button>
        </form>

        <button
          type="button"
          className="back-to-website"
          onClick={() => navigate("/")}
        >
          â† Back to QuickBite
        </button>

        <div className="admin-login-footer">
          <span>QuickBite Admin</span>
          <span>Secure Management Portal</span>
        </div>

      </div>
    </div>
  );
};

export default AdminLogin;
