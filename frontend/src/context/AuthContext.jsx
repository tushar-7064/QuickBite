import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const AuthContext = createContext(null);

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5001"}/api`;

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // ==========================================
  // CHECK SAVED LOGIN
  // ==========================================

  useEffect(() => {
    const savedToken =
      localStorage.getItem("token") ||
      localStorage.getItem("quickbite_token");
    const savedUser =
      localStorage.getItem("user") ||
      localStorage.getItem("quickbite_user");

    if (savedToken && savedUser) {
      try {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
        localStorage.setItem("token", savedToken);
        localStorage.setItem("quickbite_token", savedToken);
        localStorage.setItem("user", savedUser);
        localStorage.setItem("quickbite_user", savedUser);
      } catch (error) {
        console.error("Saved user data error:", error);

        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("quickbite_token");
        localStorage.removeItem("quickbite_user");
      }
    }

    setLoading(false);
  }, []);

  // ==========================================
  // REGISTER
  // ==========================================

  const register = async (name, email, password) => {
    try {
      const response = await fetch(
        `${API_URL}/auth/register`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          error: data.message || "Registration failed.",
        };
      }

      // Save JWT
      localStorage.setItem("token", data.token);
      localStorage.setItem("quickbite_token", data.token);

      // Save user
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem(
        "quickbite_user",
        JSON.stringify(data.user)
      );

      setToken(data.token);
      setUser(data.user);

      return {
        success: true,
        user: data.user,
        token: data.token,
        message:
          data.message ||
          "Account created successfully.",
      };
    } catch (error) {
      console.error("Register Error:", error);

      return {
        success: false,
        error:
          "Unable to connect to server. Please try again.",
      };
    }
  };

  // ==========================================
  // LOGIN
  // ==========================================

  const login = async (email, password) => {
    try {
      const response = await fetch(
        `${API_URL}/auth/login`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email: email.trim(),
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          error: data.message || "Login failed.",
        };
      }

      // Save JWT
      localStorage.setItem("token", data.token);
      localStorage.setItem("quickbite_token", data.token);

      // Save user
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem(
        "quickbite_user",
        JSON.stringify(data.user)
      );

      setToken(data.token);
      setUser(data.user);

      return {
        success: true,
        user: data.user,
        token: data.token,
        message:
          data.message || "Login successful.",
      };
    } catch (error) {
      console.error("Login Error:", error);

      return {
        success: false,
        error:
          "Unable to connect to server. Please try again.",
      };
    }
  };

  // ==========================================
  // LOGOUT
  // ==========================================

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("quickbite_token");
    localStorage.removeItem("quickbite_user");

    setToken(null);
    setUser(null);
  };

  // ==========================================
  // AUTHENTICATION STATUS
  // ==========================================

  const isAuthenticated = Boolean(
    token && user
  );

  // ==========================================
  // PROVIDER
  // ==========================================

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,

        token,
        setToken,

        register,
        login,
        logout,

        isAuthenticated,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// ==========================================
// CUSTOM HOOK
// ==========================================

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
};