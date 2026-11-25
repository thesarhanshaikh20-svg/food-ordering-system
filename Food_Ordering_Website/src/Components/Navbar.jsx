import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import "../Styles/Navbar.css";


function Navbar() {
  const [cartCount, setCartCount] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      setCartCount(cart.length);
    };

    updateCartCount();

    window.addEventListener("cartUpdated", updateCartCount);

    return () => {
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, []);

  const isActive = (path) => location.pathname === path;

  return (
    <nav
      className="navbar navbar-expand-lg sticky-top shadow-sm"
      style={{
        background: "linear-gradient(90deg, #111827, #1f2937)",
      }}
    >
      <div className="container">
        {/* Logo */}
        <Link
          className="navbar-brand fw-bold fs-3"
          to="/"
          style={{ color: "#ffb703" }}
        >
          🍔 FoodHub
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            <li className="nav-item">
              <Link
                to="/"
                className={`nav-link ${
                  isActive("/") ? "text-warning fw-bold" : "text-light"
                }`}
              >
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/menu"
                className={`nav-link ${
                  isActive("/menu") ? "text-warning fw-bold" : "text-light"
                }`}
              >
                Menu
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/dashboard"
                className={`nav-link ${
                  isActive("/dashboard") ? "text-warning fw-bold" : "text-light"
                }`}
              >
                Dashboard
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/my-orders"
                className={`nav-link ${
                  isActive("/my-orders") ? "text-warning fw-bold" : "text-light"
                }`}
              >
                My Orders
              </Link>
            </li>

            {/* Cart */}
            <li className="nav-item">
              <Link
                to="/cart"
                className="nav-link position-relative text-light"
              >
                🛒 Cart
                {cartCount > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    {cartCount}
                  </span>
                )}
              </Link>
            </li>

            {/* Login */}
            <li className="nav-item mt-2 mt-lg-0">
              <Link
                className="btn btn-outline-light rounded-pill px-3"
                to="/login"
              >
                Login
              </Link>
            </li>

            {/* Register */}
            <li className="nav-item mt-2 mt-lg-0">
              <Link
                className="btn rounded-pill px-3 fw-semibold"
                style={{
                  backgroundColor: "#ffb703",
                  color: "#000",
                }}
                to="/register"
              >
                Register
              </Link>
            </li>

            {/* Admin */}
            <li className="nav-item">
              <Link
                to="/admin"
                className={`nav-link ${
                  isActive("/admin") ? "text-warning fw-bold" : "text-light"
                }`}
              >
                Admin
              </Link>
            </li>

            {/* User Icon */}
            <li className="nav-item ms-lg-2">
              <span className="user-avatar">👤</span>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
