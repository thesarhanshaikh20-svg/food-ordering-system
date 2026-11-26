import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

import "../Styles/Navbar.css";

function Navbar() {
  const [cartCount, setCartCount] = useState(0);

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const updateCartCount = () => {
      const cart =
        JSON.parse(localStorage.getItem("cart")) || [];

      setCartCount(cart.length);
    };

    const updateUser = () => {
      setUser(
        JSON.parse(localStorage.getItem("user")) || null
      );
    };

    updateCartCount();
    updateUser();

    window.addEventListener(
      "cartUpdated",
      updateCartCount
    );

    window.addEventListener(
      "storage",
      updateUser
    );

    return () => {
      window.removeEventListener(
        "cartUpdated",
        updateCartCount
      );

      window.removeEventListener(
        "storage",
        updateUser
      );
    };
  }, []);

  const isActive = (path) =>
    location.pathname === path;

  const handleLogout = () => {
    localStorage.removeItem("user");

    setUser(null);

    navigate("/login");
  };

  return (
    <nav
      className="navbar navbar-expand-lg sticky-top shadow-sm"
      style={{
        background:
          "linear-gradient(90deg,#111827,#1f2937)",
      }}
    >
      <div className="container">

        <Link
          className="navbar-brand fw-bold fs-3"
          to="/"
          style={{ color: "#ffb703" }}
        >
          🍔 FoodHub
        </Link>

        {/* Mobile Toggle Button */}

        <button
          className="navbar-toggler custom-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        <div
          className="collapse navbar-collapse"
          id="navbarNav"
        >
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">

            <li className="nav-item">
              <Link
                to="/"
                className={`nav-link ${
                  isActive("/")
                    ? "text-warning fw-bold"
                    : "text-light"
                }`}
              >
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/menu"
                className={`nav-link ${
                  isActive("/menu")
                    ? "text-warning fw-bold"
                    : "text-light"
                }`}
              >
                Menu
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/dashboard"
                className={`nav-link ${
                  isActive("/dashboard")
                    ? "text-warning fw-bold"
                    : "text-light"
                }`}
              >
                Dashboard
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/my-orders"
                className={`nav-link ${
                  isActive("/my-orders")
                    ? "text-warning fw-bold"
                    : "text-light"
                }`}
              >
                My Orders
              </Link>
            </li>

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

            {user?.role === "admin" && (
              <li className="nav-item">
                <Link
                  to="/admin"
                  className={`nav-link ${
                    isActive("/admin")
                      ? "text-warning fw-bold"
                      : "text-light"
                  }`}
                >
                  Admin
                </Link>
              </li>
            )}

            {!user && (
              <>
                <li className="nav-item">
                  <Link
                    className="btn btn-outline-light rounded-pill px-3"
                    to="/login"
                  >
                    Login
                  </Link>
                </li>

                <li className="nav-item">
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
              </>
            )}

            {user && (
              <>
                <li className="nav-item">
                  <span className="text-light me-2">
                    👤 {user.name}
                  </span>
                </li>

                <li className="nav-item">
                  <button
                    className="btn btn-danger rounded-pill px-3"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </li>
              </>
            )}

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;