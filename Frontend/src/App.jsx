
import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";

import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import UserDashboard from "./Pages/UserDashboard";
import FoodMenu from "./Pages/FoodMenu";
import FoodDetails from "./Pages/FoodDetails";
import Cart from "./Pages/Cart";
import PlaceOrder from "./Pages/PlaceOrder";
import MyOrders from "./Pages/MyOrders";
import Contact from "./Pages/Contact";

import AdminDashboard from "./Admin/AdminDashboard";
import CategoryManagement from "./Admin/CategoryManagement";
import FoodManagement from "./Admin/FoodManagement";
import OrderManagement from "./Admin/OrderManagement";
import CustomerManagement from "./Admin/CustomerManagement";

import ScrollToTop from "./Components/ScrollToTop";
import API from "./Services/api";

function getCurrentUser() {
  try {
    return JSON.parse(sessionStorage.getItem("user") || "null");
  } catch {
    return null;
  }
}

function AccountDeletedHandler() {
  const navigate = useNavigate();

  useEffect(() => {
    const handleAccountDeleted = () => {
      navigate("/login", {
        replace: true,
        state: {
          accountDeleted: true,
        },
      });
    };

    const handleSessionExpired = () => {
      navigate("/login", {
        replace: true,
        state: {
          sessionExpired: true,
        },
      });
    };

    const checkAccountStatus = async () => {
      const token = sessionStorage.getItem("token");

      if (!token) return;

      try {
        await API.get("users/profile/");
      } catch {
        // The API response interceptor handles invalid sessions.
      }
    };

    window.addEventListener("accountDeleted", handleAccountDeleted);
    window.addEventListener("sessionExpired", handleSessionExpired);

    checkAccountStatus();

    // Check the session every second.
    const interval = setInterval(checkAccountStatus, 1000);

    return () => {
      window.removeEventListener(
        "accountDeleted",
        handleAccountDeleted
      );

      window.removeEventListener(
        "sessionExpired",
        handleSessionExpired
      );

      clearInterval(interval);
    };
  }, [navigate]);

  return null;
}

function ProtectedRoute({ children }) {
  const user = getCurrentUser();
  const token = sessionStorage.getItem("token");

  if (!user || !token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function AdminRoute({ children }) {
  const user = getCurrentUser();
  const token = sessionStorage.getItem("token");

  if (!user || !token) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <AccountDeletedHandler />
      <ScrollToTop />

      <Routes>
        {/* Public Routes */}

        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/menu" element={<FoodMenu />} />

        <Route
          path="/food-details/:id"
          element={<FoodDetails />}
        />

        <Route path="/cart" element={<Cart />} />
        <Route path="/contact" element={<Contact />} />

        {/* User Routes */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <UserDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/place-order"
          element={
            <ProtectedRoute>
              <PlaceOrder />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-orders"
          element={
            <ProtectedRoute>
              <MyOrders />
            </ProtectedRoute>
          }
        />

        {/* Admin Routes */}

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/categories"
          element={
            <AdminRoute>
              <CategoryManagement />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/foods"
          element={
            <AdminRoute>
              <FoodManagement />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/orders"
          element={
            <AdminRoute>
              <OrderManagement />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/customers"
          element={
            <AdminRoute>
              <CustomerManagement />
            </AdminRoute>
          }
        />

        {/* Unknown Routes */}

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
