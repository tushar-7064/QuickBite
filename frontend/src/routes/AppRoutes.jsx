import { Routes, Route } from "react-router-dom";

// Layout
import MainLayout from "../layouts/MainLayout";

// Public Pages
import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import Contact from "../pages/Contact/Contact";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Restaurants from "../pages/Restaurants/Restaurants";
import FoodDetails from "../pages/FoodDetails/FoodDetails";

// User Pages
import Cart from "../pages/Cart/Cart";
import Checkout from "../pages/Checkout/Checkout";
import Orders from "../pages/Orders/Orders";
import Wishlist from "../pages/Wishlist/Wishlist";
import Profile from "../pages/Profile/Profile";
import AIAssistant from "../pages/AIAssistant/AIAssistant";

// Admin
import AdminLogin from "../pages/Admin/Login/AdminLogin";
import AdminRegister from "../pages/Admin/Register/AdminRegister";

// Route Protection
import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";

const AppRoutes = () => {
  return (
    <Routes>

      {/* ================================= */}
      {/* PUBLIC ROUTES */}
      {/* ================================= */}

      <Route element={<MainLayout />}>

        <Route path="/" element={<Home />} />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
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
          path="/ai-assistant"
          element={<AIAssistant />}
        />

      </Route>


      {/* ================================= */}
      {/* USER PROTECTED ROUTES */}
      {/* ================================= */}

      <Route element={<ProtectedRoute />}>

        <Route element={<MainLayout />}>

          <Route
            path="/cart"
            element={<Cart />}
          />

          <Route
            path="/checkout"
            element={<Checkout />}
          />

          <Route
            path="/orders"
            element={<Orders />}
          />

          <Route
            path="/wishlist"
            element={<Wishlist />}
          />

          <Route
            path="/profile"
            element={<Profile />}
          />

        </Route>

      </Route>


      {/* ================================= */}
      {/* ADMIN PUBLIC ROUTES */}
      {/* ================================= */}

      <Route
        path="/admin/login"
        element={<AdminLogin />}
      />

      <Route
        path="/admin/register"
        element={<AdminRegister />}
      />


      {/* ================================= */}
      {/* ADMIN PROTECTED ROUTES */}
      {/* ================================= */}

      <Route element={<RoleRoute allowedRoles={["admin"]} />}>

        <Route path="/admin">

          <Route
            path="dashboard"
            element={
              <div>
                Admin Dashboard
              </div>
            }
          />

          <Route
            path="users"
            element={
              <div>
                Manage Users
              </div>
            }
          />

          <Route
            path="restaurants"
            element={
              <div>
                Manage Restaurants
              </div>
            }
          />

          <Route
            path="foods"
            element={
              <div>
                Manage Foods
              </div>
            }
          />

          <Route
            path="orders"
            element={
              <div>
                Manage Orders
              </div>
            }
          />

          <Route
            path="coupons"
            element={
              <div>
                Manage Coupons
              </div>
            }
          />

          <Route
            path="reports"
            element={
              <div>
                Reports
              </div>
            }
          />

        </Route>

      </Route>


      {/* ================================= */}
      {/* 404 ROUTE */}
      {/* ================================= */}

      <Route
        path="*"
        element={
          <div
            style={{
              textAlign: "center",
              padding: "100px 20px",
            }}
          >
            <h1>404</h1>
            <h2>Page Not Found</h2>
            <p>
              The page you are looking for does not exist.
            </p>
          </div>
        }
      />

    </Routes>
  );
};

export default AppRoutes;