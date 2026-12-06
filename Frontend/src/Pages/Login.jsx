
import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Swal from "sweetalert2";

import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaSignInAlt,
  FaUtensils,
} from "react-icons/fa";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { loginUser } from "../Services/api";

import "../Styles/Login.css";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  useEffect(() => {
    const showLoginMessage = async () => {
      if (location.state?.accountDeleted) {
        await Swal.fire({
          icon: "warning",
          title: "Account Deleted",
          text: "Your account has been deleted by the administrator. You have been logged out.",
          confirmButtonText: "OK",
          confirmButtonColor: "#ff6b35",
        });

        navigate("/login", {
          replace: true,
          state: {},
        });

        return;
      }

      if (location.state?.sessionExpired) {
        await Swal.fire({
          icon: "info",
          title: "Session Expired",
          text: "Your account permissions have changed. Please log in again to continue.",
          confirmButtonText: "Login Again",
          confirmButtonColor: "#ff6b35",
        });

        navigate("/login", {
          replace: true,
          state: {},
        });
      }
    };

    showLoginMessage();
  }, [location.state, navigate]);

  const handleChange = (e) => {
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    const email = formData.email.trim().toLowerCase();
    const password = formData.password;

    if (!email || !password.trim()) {
      Swal.fire(
        "Missing Information",
        "Please enter your email and password.",
        "warning"
      );
      return;
    }

    try {
      setLoading(true);

      const response = await loginUser({ email, password });

      if (!response.success || !response.token || !response.user) {
        throw new Error("Invalid login response from server.");
      }

      const user = {
        ...response.user,
        name: response.user.username,
        role: response.user.role,
        token: response.token,
      };

      sessionStorage.setItem("user", JSON.stringify(user));
      sessionStorage.setItem("token", response.token);

      localStorage.removeItem("user");
      localStorage.removeItem("token");

      window.dispatchEvent(new Event("userUpdated"));

      await Swal.fire({
        icon: "success",
        title: `Welcome ${user.name}!`,
        text: "Login successful.",
        timer: 1500,
        showConfirmButton: false,
      });

      // Preserve the direct Order Now checkout after login.
      const redirectTo = location.state?.redirectTo;
      const directOrder = location.state?.directOrder;

      if (user.role === "admin") {
        navigate("/admin");
      } else if (
        redirectTo === "/place-order" &&
        directOrder
      ) {
        navigate("/place-order", {
          state: {
            directOrder,
          },
        });
      } else {
        navigate("/");
      }
    } catch (error) {
      console.error("Login error:", error.response?.data || error);

      let message = "Invalid email or password. Please try again.";

      if (error.response?.data?.message) {
        message = error.response.data.message;
      } else if (error.response?.data?.detail) {
        message = error.response.data.detail;
      } else if (error.code === "ERR_NETWORK") {
        message = "Django backend is not connected.";
      }

      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: message,
        confirmButtonColor: "#ff6b35",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <section className="login-page">
        <div className="container">
          <div className="row justify-content-center align-items-center">
            <div className="col-md-8 col-lg-5">
              <div className="login-card">
                <div className="login-icon">
                  <FaUtensils />
                </div>

                <span className="login-welcome">
                  WELCOME BACK
                </span>

                <h2 className="login-title">
                  Login to FoodHub
                </h2>

                <p className="login-subtitle">
                  Sign in to continue ordering your favourite food.
                </p>

                <form onSubmit={handleLogin}>
                  <div className="login-form-group">
                    <label htmlFor="login-email">
                      Email Address
                    </label>

                    <div className="login-input-wrapper">
                      <FaEnvelope />

                      <input
                        id="login-email"
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        autoComplete="email"
                      />
                    </div>
                  </div>

                  <div className="login-form-group">
                    <label htmlFor="login-password">
                      Password
                    </label>

                    <div className="login-input-wrapper">
                      <FaLock />

                      <input
                        id="login-password"
                        type={showPassword ? "text" : "password"}
                        name="password"
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={handleChange}
                        autoComplete="current-password"
                      />

                      <button
                        type="button"
                        className="password-toggle"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                      >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="login-btn"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" />
                        Logging In...
                      </>
                    ) : (
                      <>
                        <FaSignInAlt className="me-2" />
                        Login Now
                      </>
                    )}
                  </button>
                </form>

                <div className="login-divider">
                  <span>NEW TO FOODHUB?</span>
                </div>

                <p className="register-link">
                  Don't have an account?{" "}
                  <Link to="/register">
                    Create Account
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Login;
