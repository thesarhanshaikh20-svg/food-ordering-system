import { Link } from "react-router-dom";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import "../Styles/Register.css";

function Register() {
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

                <form>

                  <div className="mb-3">
                    <label className="form-label">
                      Full Name
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter Full Name"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">
                      Email Address
                    </label>

                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter Email"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">
                      Phone Number
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter Phone Number"
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label">
                      Password
                    </label>

                    <input
                      type="password"
                      className="form-control"
                      placeholder="Enter Password"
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