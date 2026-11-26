import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import "../Styles/Login.css";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      !formData.email.trim() ||
      !formData.password.trim()
    ) {
      Swal.fire({
        icon: "warning",
        title: "Please Fill All Fields",
      });
      return;
    }

    if (!emailRegex.test(formData.email)) {
      Swal.fire({
        icon: "error",
        title: "Invalid Email Address",
      });
      return;
    }

    /* Admin Login */

    if (
      formData.email === "admin@foodhub.com" &&
      formData.password === "admin123"
    ) {
      localStorage.setItem(
        "user",
        JSON.stringify({
          name: "Admin",
          email: formData.email,
          role: "admin",
        })
      );

      window.dispatchEvent(
        new Event("storage")
      );

      Swal.fire({
        icon: "success",
        title: "Admin Login Successful",
      }).then(() => {
        navigate("/admin");
      });

      return;
    }

    /* User Login */

    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = users.find(
      (user) =>
        user.email.toLowerCase() ===
          formData.email.toLowerCase() &&
        user.password ===
          formData.password
    );

    if (!foundUser) {
      Swal.fire({
        icon: "error",
        title: "Invalid Email or Password",
      });

      return;
    }

    localStorage.setItem(
      "user",
      JSON.stringify({
        name: foundUser.name,
        email: foundUser.email,
        role: foundUser.role,
      })
    );

    window.dispatchEvent(
      new Event("storage")
    );

    Swal.fire({
      icon: "success",
      title: `Welcome ${foundUser.name}`,
    }).then(() => {
      navigate("/dashboard");
    });
  };

  return (
    <>
      <Navbar />

      <div className="login-page">

        <div className="container">

          <div className="row justify-content-center">

            <div className="col-md-6 col-lg-5">

              <div className="login-card">

                <h2 className="login-title">
                  Welcome Back 👋
                </h2>

                <p className="login-subtitle">
                  Login to continue ordering delicious food
                </p>

                <form onSubmit={handleLogin}>

                  <div className="mb-3">

                    <label className="form-label">
                      Email Address
                    </label>

                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      placeholder="Enter Email"
                      value={formData.email}
                      onChange={handleChange}
                    />

                  </div>

                  <div className="mb-4">

                    <label className="form-label">
                      Password
                    </label>

                    <input
                      type="password"
                      className="form-control"
                      name="password"
                      placeholder="Enter Password"
                      value={formData.password}
                      onChange={handleChange}
                    />

                  </div>

                  <button
                    type="submit"
                    className="login-btn"
                  >
                    Login
                  </button>

                </form>

                <p className="register-link">

                  Don't have an account?

                  <Link to="/register">
                    Register Here
                  </Link>

                </p>

                <hr />

                <div className="admin-demo">

                  <strong>
                    Admin Demo Login
                  </strong>

                  <p>
                    admin@foodhub.com
                  </p>

                  <p>
                    admin123
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Login;