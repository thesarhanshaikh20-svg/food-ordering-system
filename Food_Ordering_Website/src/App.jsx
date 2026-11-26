import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// User Pages
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import UserDashboard from "./Pages/UserDashboard";
import FoodMenu from "./Pages/FoodMenu";
import FoodDetails from "./Pages/FoodDetails";
import Cart from "./Pages/Cart";
import PlaceOrder from "./Pages/PlaceOrder";
import MyOrders from "./Pages/MyOrders";

// Admin Pages
import AdminDashboard from "./Admin/AdminDashboard";
import CategoryManagement from "./Admin/CategoryManagement";
import FoodManagement from "./Admin/FoodManagement";
import OrderManagement from "./Admin/OrderManagement";

/* Admin Protection */

function ProtectedAdmin({ children }) {
  const user =
    JSON.parse(localStorage.getItem("user")) || null;

  if (user?.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* User Routes */}

        <Route path="/" element={<Home />} />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/dashboard"
          element={<UserDashboard />}
        />

        <Route
          path="/menu"
          element={<FoodMenu />}
        />

        <Route
          path="/food-details"
          element={<FoodDetails />}
        />

        <Route
          path="/cart"
          element={<Cart />}
        />

        <Route
          path="/place-order"
          element={<PlaceOrder />}
        />

        <Route
          path="/my-orders"
          element={<MyOrders />}
        />

        {/* Protected Admin Routes */}

        <Route
          path="/admin"
          element={
            <ProtectedAdmin>
              <AdminDashboard />
            </ProtectedAdmin>
          }
        />

        <Route
          path="/admin/categories"
          element={
            <ProtectedAdmin>
              <CategoryManagement />
            </ProtectedAdmin>
          }
        />

        <Route
          path="/admin/foods"
          element={
            <ProtectedAdmin>
              <FoodManagement />
            </ProtectedAdmin>
          }
        />

        <Route
          path="/admin/orders"
          element={
            <ProtectedAdmin>
              <OrderManagement />
            </ProtectedAdmin>
          }
        />

        {/* Not Found */}

        <Route
          path="*"
          element={<Home />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;