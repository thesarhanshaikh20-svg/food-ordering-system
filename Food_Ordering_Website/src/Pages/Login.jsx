import { Link } from "react-router-dom";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import "../Styles/Login.css";

function Login() {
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

                <form>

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