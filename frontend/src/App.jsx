import { Routes, Route, Navigate } from "react-router-dom";

// =========================
// Scroll Management
// =========================
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";

// =========================
// Layouts
// =========================
import MainLayout from "./layouts/MainLayout";
import AdminLayout from "./layouts/AdminLayout";

// =========================
// Public Pages
// =========================
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import ForgotPassword from "./pages/ForgotPassword/ForgotPassword";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import Restaurants from "./pages/Restaurants/Restaurants";
import FoodDetails from "./pages/FoodDetails/FoodDetails";
import BirthdayParty from "./pages/BirthdayParty/BirthdayParty";
import Catering from "./pages/Catering/Catering";
import Menu from "./pages/Menu/Menu";

// =========================
// Customer Pages
// =========================
import Cart from "./pages/Cart/Cart";
import Checkout from "./pages/Checkout/Checkout";
import Orders from "./pages/Orders/Orders";
import OrderSuccess from "./pages/OrderSuccess/OrderSuccess";
import Profile from "./pages/Profile/Profile";
import Wishlist from "./pages/Wishlist/Wishlist";

// =========================
// AI
// =========================
import AIAssistant from "./pages/AIAssistant/AIAssistant";

// =========================
// Authentication
// =========================
import ProtectedRoute from "./components/Auth/ProtectedRoute";
import AdminProtectedRoute from "./components/Admin/AdminProtectedRoute";
import AdminLogin from "./pages/AdminLogin/AdminLogin";

// =========================
// Admin Pages
// =========================
import AdminDashboard from "./pages/Admin/Dashboard/AdminDashboard";
import AdminRestaurants from "./pages/Admin/Restaurants/AdminRestaurants";
import AdminFoodItems from "./pages/Admin/FoodItems/AdminFoodItems";
import AdminOrders from "./pages/Admin/Orders/AdminOrders";
import AdminReports from "./pages/Admin/Reports/AdminReports";


// =====================================================
// APP
// =====================================================

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>

      {/* =================================================
          CUSTOMER / MAIN WEBSITE
          ================================================= */}

      <Route element={<MainLayout />}>

        {/* =========================
            PUBLIC ROUTES
            ========================= */}

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="/restaurants"
          element={<Restaurants />}
        />

        <Route
          path="/food/:id"
          element={<FoodDetails />}
        />

        <Route
          path="/birthday-party"
          element={<BirthdayParty />}
        />

        <Route
          path="/catering"
          element={<Catering />}
        />

        <Route
          path="/menu"
          element={<Menu />}
        />


        {/* =========================
            AUTHENTICATION
            ========================= */}

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />


        {/* =================================================
            PROTECTED CUSTOMER ROUTES
            ================================================= */}

        <Route element={<ProtectedRoute />}>

          <Route
            path="/cart"
            element={<Cart />}
          />

          <Route
            path="/checkout"
            element={<Checkout />}
          />

          {/* My Orders */}
          <Route
            path="/orders"
            element={<Orders />}
          />

          {/* Order Success / Order Details */}
          <Route
            path="/orders/:orderId"
            element={<OrderSuccess />}
          />

          <Route
            path="/profile"
            element={<Profile />}
          />

          <Route
            path="/wishlist"
            element={<Wishlist />}
          />

        </Route>


        {/* =========================
            AI ASSISTANT
            ========================= */}

        <Route
          path="/ai"
          element={<AIAssistant />}
        />

        <Route
          path="/ai-assistant"
          element={<AIAssistant />}
        />

      </Route>


      {/* =================================================
          ADMIN LOGIN
          ================================================= */}

      <Route
        path="/admin/login"
        element={<AdminLogin />}
      />


      {/* =================================================
          ADMIN PANEL
          ================================================= */}

      <Route element={<AdminProtectedRoute />}>

        <Route
          path="/admin"
          element={<AdminLayout />}
        >

          {/* Dashboard */}

          <Route
            index
            element={<AdminDashboard />}
          />


          {/* Restaurants */}

          <Route
            path="restaurants"
            element={<AdminRestaurants />}
          />


          {/* Menu / Food Items */}

          <Route
            path="menu"
            element={<AdminFoodItems />}
          />


          {/* Orders */}

          <Route
            path="orders"
            element={<AdminOrders />}
          />


          {/* Reports */}

          <Route
            path="reports"
            element={<AdminReports />}
          />

        </Route>

      </Route>


      {/* =================================================
          OLD HOME ROUTE
          ================================================= */}

      <Route
        path="/home"
        element={<Navigate to="/" replace />}
      />


      {/* =================================================
          404 PAGE
          ================================================= */}

      <Route
        path="*"
        element={
          <div
            style={{
              minHeight: "100vh",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              padding: "30px",
              background: "#f8f9fa",
            }}
          >

            <h1
              style={{
                fontSize: "80px",
                margin: 0,
                color: "#ff6b35",
                fontWeight: "800",
              }}
            >
              404
            </h1>

            <h2
              style={{
                margin: "10px 0",
                color: "#222",
              }}
            >
              Page Not Found
            </h2>

            <p
              style={{
                color: "#666",
                marginBottom: "25px",
              }}
            >
              Sorry, the page you are looking for does not exist.
            </p>

            <button
              onClick={() => {
                window.location.href = "/";
              }}
              style={{
                padding: "12px 25px",
                border: "none",
                borderRadius: "8px",
                background: "#ff6b35",
                color: "#fff",
                fontSize: "16px",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Go Back Home
            </button>

          </div>
        }
      />

    </Routes>
    </>
  );
}

export default App;