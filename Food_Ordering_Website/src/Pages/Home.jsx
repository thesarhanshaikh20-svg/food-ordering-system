import { Link } from "react-router-dom";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import "../Styles/Home.css";

function Home() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}

      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-6">
              <span className="hero-badge">
                🚀 Fast Delivery in 30 Minutes
              </span>

              <h1 className="hero-title">
                Delicious Food Delivered
                <span> To Your Doorstep</span>
              </h1>

              <p className="hero-text">
                Order your favorite meals from the best
                restaurants near you and enjoy quick delivery.
              </p>

              <div className="hero-buttons">
                <Link
                  to="/menu"
                  className="btn btn-warning btn-lg"
                >
                  Explore Menu
                </Link>

                <Link
                  to="/cart"
                  className="btn btn-outline-light btn-lg"
                >
                  Order Now
                </Link>
              </div>
            </div>

            <div className="col-lg-6 text-center">
              <img
                src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900"
                alt="Pizza"
                className="hero-image"
              />
            </div>

          </div>
        </div>
      </section>

      {/* Categories */}

      <section className="categories-section">
        <div className="container">

          <h2 className="section-title">
            Browse Categories
          </h2>

          <div className="row">

            <div className="col-md-3 col-6 mb-4">
              <Link to="/menu" className="category-card">
                <div className="category-icon">🍕</div>
                <h5>Pizza</h5>
                <small>Explore Pizza</small>
              </Link>
            </div>

            <div className="col-md-3 col-6 mb-4">
              <Link to="/menu" className="category-card">
                <div className="category-icon">🍔</div>
                <h5>Burger</h5>
                <small>Explore Burger</small>
              </Link>
            </div>

            <div className="col-md-3 col-6 mb-4">
              <Link to="/menu" className="category-card">
                <div className="category-icon">🍝</div>
                <h5>Pasta</h5>
                <small>Explore Pasta</small>
              </Link>
            </div>

            <div className="col-md-3 col-6 mb-4">
              <Link to="/menu" className="category-card">
                <div className="category-icon">🥤</div>
                <h5>Drinks</h5>
                <small>Explore Drinks</small>
              </Link>
            </div>

          </div>

        </div>
      </section>

      {/* Featured Foods */}

      <section className="featured-section">
        <div className="container">

          <h2 className="section-title">
            Popular Foods
          </h2>

          <div className="row">

            <div className="col-md-4 mb-4">
              <div className="food-card-home">
                <img
                  src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"
                  alt="Pizza"
                />

                <div className="food-content">
                  <h5>Cheese Pizza</h5>
                  <p>₹299</p>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="food-card-home">
                <img
                  src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
                  alt="Burger"
                />

                <div className="food-content">
                  <h5>Veg Burger</h5>
                  <p>₹199</p>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="food-card-home">
                <img
                  src="https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600"
                  alt="Pasta"
                />

                <div className="food-content">
                  <h5>White Sauce Pasta</h5>
                  <p>₹249</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Why Choose Us */}

      <section className="features-section">
        <div className="container">
          <h2 className="section-title">
            Why Choose Us
          </h2>

          <div className="row">

            <div className="col-md-4 mb-4">
              <div className="feature-card">
                <h1>🚚</h1>
                <h4>Fast Delivery</h4>
                <p>
                  Get food delivered within minutes.
                </p>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="feature-card">
                <h1>🍽️</h1>
                <h4>Fresh Food</h4>
                <p>
                  Prepared using fresh ingredients.
                </p>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="feature-card">
                <h1>⭐</h1>
                <h4>Best Quality</h4>
                <p>
                  Top quality meals at affordable prices.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Stats */}

      <section className="stats-section">
        <div className="container">
          <div className="row text-center">

            <div className="col-md-3 col-6">
              <h2>500+</h2>
              <p>Customers</p>
            </div>

            <div className="col-md-3 col-6">
              <h2>120+</h2>
              <p>Food Items</p>
            </div>

            <div className="col-md-3 col-6">
              <h2>50+</h2>
              <p>Categories</p>
            </div>

            <div className="col-md-3 col-6">
              <h2>24/7</h2>
              <p>Support</p>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}

      <section className="cta-section">
        <div className="container text-center">

          <h2>
            Hungry? Order Your Favorite Food Now!
          </h2>

          <p>
            Explore our delicious menu and enjoy
            instant delivery.
          </p>

          <Link
            to="/menu"
            className="btn btn-warning btn-lg"
          >
            Order Now
          </Link>

        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;