
import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import {
  FaShoppingCart,
  FaUserCircle,
  FaBars,
  FaTimes,
  FaSignOutAlt,
  FaClipboardList,
  FaTachometerAlt,
  FaEnvelope,
} from "react-icons/fa";

import "../Styles/Navbar.css";

function Navbar() {
  const [cartCount, setCartCount] = useState(0);
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const readUser = () => {
      try {
        setUser(
          JSON.parse(sessionStorage.getItem("user") || "null")
        );
      } catch {
        setUser(null);
      }
    };

    const updateCartCount = () => {
      try {
        const cart = JSON.parse(localStorage.getItem("cart") || "[]");

        const count = Array.isArray(cart)
          ? cart.reduce(
              (total, item) =>
                total + Math.max(0, Number(item.quantity) || 1),
              0
            )
          : 0;

        setCartCount(count);
      } catch {
        setCartCount(0);
      }
    };

    readUser();
    updateCartCount();

    window.addEventListener("cartUpdated", updateCartCount);
    window.addEventListener("userUpdated", readUser);

    return () => {
      window.removeEventListener("cartUpdated", updateCartCount);
      window.removeEventListener("userUpdated", readUser);
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);

    try {
      setUser(
        JSON.parse(sessionStorage.getItem("user") || "null")
      );
    } catch {
      setUser(null);
    }
  }, [location.pathname]);

  const isActive = (path) => location.pathname === path;

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("token");

    setUser(null);
    closeMenu();

    window.dispatchEvent(new Event("userUpdated"));

    navigate("/login");
  };

  const navLinkClass = (path) =>
    `foodhub-nav-link ${isActive(path) ? "active" : ""}`;

  return (
    <nav className="foodhub-navbar">
      <div className="container foodhub-nav-container">
        <Link to="/" className="foodhub-brand" onClick={closeMenu}>
          <img
            src="/logo.svg"
            alt="FoodHub Logo"
            className="foodhub-brand-logo"
          />

          <span>
            Food<span>Hub</span>
          </span>
        </Link>

        <button
          type="button"
          className="foodhub-mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <div className={`foodhub-nav-content ${menuOpen ? "show" : ""}`}>
          <div className="foodhub-nav-links">
            <Link to="/" className={navLinkClass("/")} onClick={closeMenu}>
              Home
            </Link>

            <Link
              to="/menu"
              className={navLinkClass("/menu")}
              onClick={closeMenu}
            >
              Menu
            </Link>

            <Link
              to="/dashboard"
              className={navLinkClass("/dashboard")}
              onClick={closeMenu}
            >
              <FaTachometerAlt /> Dashboard
            </Link>

            <Link
              to="/my-orders"
              className={navLinkClass("/my-orders")}
              onClick={closeMenu}
            >
              <FaClipboardList /> My Orders
            </Link>

            <Link
              to="/contact"
              className={navLinkClass("/contact")}
              onClick={closeMenu}
            >
              <FaEnvelope /> Contact
            </Link>

            {user?.role === "admin" && (
              <Link
                to="/admin"
                className={navLinkClass("/admin")}
                onClick={closeMenu}
              >
                Admin
              </Link>
            )}

            <Link
              to="/cart"
              className={`foodhub-cart-link ${
                isActive("/cart") ? "active" : ""
              }`}
              onClick={closeMenu}
            >
              <FaShoppingCart />
              <span>Cart</span>

              {cartCount > 0 && (
                <span className="foodhub-cart-count">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>
          </div>

          <div className="foodhub-nav-actions">
            {!user ? (
              <>
                <Link
                  to="/login"
                  className="foodhub-login-btn"
                  onClick={closeMenu}
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="foodhub-register-btn"
                  onClick={closeMenu}
                >
                  Get Started
                </Link>
              </>
            ) : (
              <>
                <div className="foodhub-user-info">
                  <FaUserCircle />
                  <span>{user.name || user.username || "User"}</span>
                </div>

                <button
                  type="button"
                  className="foodhub-logout-btn"
                  onClick={handleLogout}
                >
                  <FaSignOutAlt /> Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
