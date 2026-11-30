
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaUserPlus,
  FaUtensils,
} from "react-icons/fa";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import { registerUser } from "../Services/api";

import "../Styles/Register.css";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim().toLowerCase();
    const phone = formData.phone.trim();
    const password = formData.password;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[6-9]\d{9}$/;

    if (!name || !email || !phone || !password.trim()) {
      Swal.fire({
        icon: "warning",
        title: "All Fields Are Required",
        text: "Please fill in all the fields.",
        confirmButtonColor: "#ff6b35",
      });
      return;
    }

    if (name.length < 3) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Name",
        text: "Name must contain at least 3 characters.",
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

    if (!phoneRegex.test(phone)) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Phone Number",
        text: "Please enter a valid 10-digit Indian mobile number.",
        confirmButtonColor: "#ff6b35",
      });
      return;
    }

    if (password.length < 6) {
      Swal.fire({
        icon: "warning",
        title: "Weak Password",
        text: "Password must be at least 6 characters long.",
        confirmButtonColor: "#ff6b35",
      });
      return;
    }

    try {
      setLoading(true);

      await registerUser({
        name,
        email,
        phone,
        password,
        role: "user",
      });

      await Swal.fire({
        icon: "success",
        title: "Registration Successful!",
        text: "Your account has been created. Please login.",
        confirmButtonColor: "#ff6b35",
      });

      navigate("/login");
    } catch (error) {
      console.error("Registration error:", error);

      if (
        error.code === "ERR_NETWORK" ||
        error.message === "Network Error"
      ) {
        Swal.fire({
          icon: "error",
          title: "Server Not Connected",
          text: "Registration will work once the Django backend is connected.",
          confirmButtonColor: "#ff6b35",
        });
      } else {
        const errorMessage =
          error.response?.data?.email?.[0] ||
          error.response?.data?.detail ||
          error.response?.data?.message ||
          "This email or phone number may already be registered.";

        Swal.fire({
          icon: "error",
          title: "Registration Failed",
          text: errorMessage,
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

      <section className="register-page">
        <div className="container">
          <div className="row justify-content-center align-items-center">
            <div className="col-md-8 col-lg-6">

              <div className="register-card">

                <div className="register-icon">
                  <FaUtensils />
                </div>

                <span className="register-welcome">
                  JOIN FOODHUB
                </span>

                <h2 className="register-title">
                  Create Your Account
                </h2>

                <p className="register-subtitle">
                  Sign up and enjoy delicious food delivered to your door.
                </p>

                <form onSubmit={handleRegister}>

                  <div className="register-form-group">
                    <label htmlFor="register-name">
                      Full Name
                    </label>

                    <div className="register-input-wrapper">
                      <FaUser />

                      <input
                        id="register-name"
                        type="text"
                        name="name"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={handleChange}
                        autoComplete="name"
                      />
                    </div>
                  </div>

                  <div className="register-form-group">
                    <label htmlFor="register-email">
                      Email Address
                    </label>

                    <div className="register-input-wrapper">
                      <FaEnvelope />

                      <input
                        id="register-email"
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        autoComplete="email"
                      />
                    </div>
                  </div>

                  <div className="register-form-group">
                    <label htmlFor="register-phone">
                      Phone Number
                    </label>

                    <div className="register-input-wrapper">
                      <FaPhone />

                      <input
                        id="register-phone"
                        type="tel"
                        name="phone"
                        placeholder="Enter 10-digit mobile number"
                        value={formData.phone}
                        onChange={handleChange}
                        maxLength={10}
                        autoComplete="tel"
                      />
                    </div>
                  </div>

                  <div className="register-form-group">
                    <label htmlFor="register-password">
                      Password
                    </label>

                    <div className="register-input-wrapper">
                      <FaLock />

                      <input
                        id="register-password"
                        type={showPassword ? "text" : "password"}
                        name="password"
                        placeholder="Create a password"
                        value={formData.password}
                        onChange={handleChange}
                        autoComplete="new-password"
                      />

                      <button
                        type="button"
                        className="register-password-toggle"
                        onClick={() =>
                          setShowPassword(!showPassword)
                        }
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                      >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                      </button>
                    </div>

                    <small className="register-hint">
                      Password must contain at least 6 characters.
                    </small>
                  </div>

                  <button
                    type="submit"
                    className="register-btn"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" />
                        Creating Account...
                      </>
                    ) : (
                      <>
                        <FaUserPlus className="me-2" />
                        Create Account
                      </>
                    )}
                  </button>

                </form>

                <div className="register-divider">
                  <span>ALREADY A MEMBER?</span>
                </div>

                <p className="register-login-link">
                  Already have an account?
                  <Link to="/login">
                    Login Here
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

export default Register;
