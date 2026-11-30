
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    const email = formData.email.trim();
    const password = formData.password;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || !password.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Missing Information",
        text: "Please enter your email and password.",
        confirmButtonColor: "#ff6b35",
      });
      return;
    }

    if (!emailRegex.test(email)) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Email",
        text: "Please enter a valid email address.",
        confirmButtonColor: "#ff6b35",
      });
      return;
    }

    try {
      setLoading(true);

      const response = await loginUser({
        email,
        password,
      });

      const user = response.data;

      localStorage.setItem("user", JSON.stringify(user));

      await Swal.fire({
        icon: "success",
        title: `Welcome ${user.name || "Back"}!`,
        text: "Login successful.",
        timer: 1500,
        showConfirmButton: false,
      });

      if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } catch (error) {
      console.error("Login error:", error);

      if (
        error.code === "ERR_NETWORK" ||
        error.message === "Network Error"
      ) {
        Swal.fire({
          icon: "error",
          title: "Server Not Connected",
          text: "Login will work once the Django backend is connected.",
          confirmButtonColor: "#ff6b35",
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Login Failed",
          text:
            error.response?.data?.detail ||
            "Invalid email or password. Please try again.",
          confirmButtonColor: "#ff6b35",
        });
      }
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
                  Don't have an account?
                  {" "}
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
