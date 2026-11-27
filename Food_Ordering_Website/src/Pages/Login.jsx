import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import { loginUser } from "../Services/api";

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

  const handleLogin = async (e) => {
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

    try {
      const response =
        await loginUser({
          email: formData.email,
          password:
            formData.password,
        });

      const user =
        response.data;

      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );

      Swal.fire({
        icon: "success",
        title: `Welcome ${user.name}`,
      });

      if (
        user.role ===
        "admin"
      ) {
        navigate("/admin");
      } else {
        navigate(
          "/dashboard"
        );
      }
    } catch (error) {
      console.error(error);

      Swal.fire({
        icon: "error",
        title:
          "Invalid Email or Password",
      });
    }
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