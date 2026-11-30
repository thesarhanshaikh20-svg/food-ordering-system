
import { BrowserRouter, Routes, Route } from "react-router-dom";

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
import Contact from "./Pages/Contact";

// Admin Pages
import AdminDashboard from "./Admin/AdminDashboard";
import CategoryManagement from "./Admin/CategoryManagement";
import FoodManagement from "./Admin/FoodManagement";
import OrderManagement from "./Admin/OrderManagement";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* User Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<UserDashboard />} />

        <Route path="/menu" element={<FoodMenu />} />
        <Route path="/food-details" element={<FoodDetails />} />

        <Route path="/cart" element={<Cart />} />
        <Route path="/place-order" element={<PlaceOrder />} />
        <Route path="/my-orders" element={<MyOrders />} />
        <Route path="/contact" element={<Contact />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route
          path="/admin/categories"
          element={<CategoryManagement />}
        />
        <Route
          path="/admin/foods"
          element={<FoodManagement />}
        />
        <Route
          path="/admin/orders"
          element={<OrderManagement />}
        />

        {/* Not Found Route */}
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
