import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import "../Styles/Register.css";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = (e) => {
    e.preventDefault();

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const phoneRegex =
      /^[0-9]{10}$/;

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.password.trim()
    ) {
      Swal.fire({
        icon: "warning",
        title: "All Fields Are Required",
      });
      return;
    }

    if (formData.name.length < 3) {
      Swal.fire({
        icon: "error",
        title: "Invalid Name",
        text: "Name must contain at least 3 characters",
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

    if (!phoneRegex.test(formData.phone)) {
      Swal.fire({
        icon: "error",
        title: "Invalid Phone Number",
        text: "Phone number must be exactly 10 digits",
      });
      return;
    }

    if (formData.password.length < 6) {
      Swal.fire({
        icon: "error",
        title: "Weak Password",
        text: "Password must be at least 6 characters long",
      });
      return;
    }

    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    const userExists = users.find(
      (user) =>
        user.email.toLowerCase() ===
        formData.email.toLowerCase()
    );

    if (userExists) {
      Swal.fire({
        icon: "error",
        title: "User Already Exists",
        text: "Try logging in instead",
      });
      return;
    }

    const newUser = {
      ...formData,
      role: "user",
      createdAt:
        new Date().toLocaleString(),
    };

    users.push(newUser);

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );

    Swal.fire({
      icon: "success",
      title: "Registration Successful",
      text: "Please login to continue",
      confirmButtonColor: "#198754",
    }).then(() => {
      navigate("/login");
    });
  };

  return (
    <>
      <Navbar />

      <div className="register-page">

        <div className="container">

          <div className="row justify-content-center">

            <div className="col-lg-6 col-md-8">

              <div className="register-card">

                <h2 className="register-title">
                  Create Account 🚀
                </h2>

                <p className="register-subtitle">
                  Join us and enjoy delicious food delivery
                </p>

                <form onSubmit={handleRegister}>

                  <div className="mb-3">

                    <label className="form-label">
                      Full Name
                    </label>

                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      placeholder="Enter Full Name"
                      value={formData.name}
                      onChange={handleChange}
                    />

                  </div>

                  <div className="mb-3">

                    <label className="form-label">
                      Email Address
                    </label>

                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="Enter Email"
                      value={formData.email}
                      onChange={handleChange}
                    />

                  </div>

                  <div className="mb-3">

                    <label className="form-label">
                      Phone Number
                    </label>

                    <input
                      type="text"
                      name="phone"
                      className="form-control"
                      placeholder="Enter Phone Number"
                      value={formData.phone}
                      onChange={handleChange}
                    />

                  </div>

                  <div className="mb-4">

                    <label className="form-label">
                      Password
                    </label>

                    <input
                      type="password"
                      name="password"
                      className="form-control"
                      placeholder="Enter Password"
                      value={formData.password}
                      onChange={handleChange}
                    />

                  </div>

                  <button
                    type="submit"
                    className="register-btn"
                  >
                    Create Account
                  </button>

                </form>

                <p className="login-link">

                  Already have an account?

                  <Link to="/login">
                    Login Here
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

export default Register;