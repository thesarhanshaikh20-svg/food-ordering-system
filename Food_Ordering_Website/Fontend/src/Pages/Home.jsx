
import { Link } from "react-router-dom";
import { FaArrowRight, FaStar, FaClock, FaTruck, FaLeaf, FaUtensils, FaInstagram, FaHeart } from "react-icons/fa";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import "../Styles/Home.css";

const categories = [
  { icon: "🍕", name: "Pizza", count: "12+ Items" },
  { icon: "🍔", name: "Burgers", count: "15+ Items" },
  { icon: "🍝", name: "Pasta", count: "10+ Items" },
  { icon: "🥤", name: "Drinks", count: "8+ Items" },
];

const foods = [
  {
    name: "Cheese Pizza",
    description: "Loaded with cheese and fresh toppings",
    price: 299,
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700",
    tag: "Bestseller",
  },
  {
    name: "Classic Burger",
    description: "Crispy patty with delicious fresh veggies",
    price: 199,
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700",
    tag: "Popular",
  },
  {
    name: "Creamy Pasta",
    description: "Rich white sauce with Italian flavours",
    price: 249,
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=700",
    tag: "Chef's Choice",
  },
];

function Home() {
  return (
    <>
      <Navbar />

      <main className="foodhub-home">

        {/* HERO SECTION */}
        <section className="fh-hero">
          <div className="container">
            <div className="row align-items-center">

              <div className="col-lg-6 fh-hero-content">
                <span className="fh-eyebrow">
                  <FaStar /> GOOD FOOD, GOOD MOOD
                </span>

                <h1>
                  Delicious food.
                  <span> Delivered with love.</span>
                </h1>

                <p>
                  Discover amazing flavours, explore your favourite
                  dishes and get fresh food delivered right to your
                  doorstep.
                </p>

                <div className="fh-hero-actions">
                  <Link to="/menu" className="fh-primary-btn">
                    Explore Menu <FaArrowRight />
                  </Link>

                  <Link to="/cart" className="fh-secondary-btn">
                    View Cart
                  </Link>
                </div>

                <div className="fh-trust-row">
                  <div>
                    <FaStar className="fh-star" />
                    <strong>4.9/5</strong>
                    <small>Customer Rating</small>
                  </div>

                  <div>
                    <FaClock />
                    <strong>30 Min</strong>
                    <small>Fast Delivery</small>
                  </div>
                </div>
              </div>

              <div className="col-lg-6 fh-hero-visual">
                <div className="fh-image-circle"></div>

                <img
                  src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1000"
                  alt="Delicious freshly prepared pizza"
                  className="fh-hero-image"
                />

                <div className="fh-floating-card fh-card-top">
                  <span>⭐</span>
                  <div>
                    <strong>Top Rated</strong>
                    <small>Fresh & Delicious</small>
                  </div>
                </div>

                <div className="fh-floating-card fh-card-bottom">
                  <span>🚀</span>
                  <div>
                    <strong>Fast Delivery</strong>
                    <small>At your doorstep</small>
                  </div>
                </div>
              </div>

            </div>
          </div>

          <div className="fh-hero-decoration"></div>
        </section>

        {/* BENEFITS STRIP */}
        <section className="fh-benefits">
          <div className="container">
            <div className="row text-center">

              <div className="col-md-4 fh-benefit">
                <FaTruck />
                <span>Fast Delivery</span>
              </div>

              <div className="col-md-4 fh-benefit">
                <FaLeaf />
                <span>Fresh Ingredients</span>
              </div>

              <div className="col-md-4 fh-benefit">
                <FaUtensils />
                <span>Quality Food</span>
              </div>

            </div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="fh-section fh-categories">
          <div className="container">

            <div className="fh-section-heading">
              <div>
                <span className="fh-label">WHAT'S ON YOUR MIND?</span>
                <h2>Explore Categories</h2>
                <p>Find something delicious for every craving.</p>
              </div>

              <Link to="/menu" className="fh-text-link">
                View All <FaArrowRight />
              </Link>
            </div>

            <div className="row">
              {categories.map((category, index) => (
                <div className="col-lg-3 col-6 mb-4" key={category.name}>
                  <Link
                    to="/menu"
                    className="fh-category-card"
                    style={{ "--card-delay": `${index * 0.12}s` }}
                  >
                    <span className="fh-category-icon">
                      {category.icon}
                    </span>
                    <h4>{category.name}</h4>
                    <small>{category.count}</small>
                  </Link>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* POPULAR FOOD */}
        <section className="fh-section fh-popular">
          <div className="container">

            <div className="fh-section-heading">
              <div>
                <span className="fh-label">CUSTOMER FAVOURITES</span>
                <h2>Popular Dishes</h2>
                <p>Delicious choices loved by our customers.</p>
              </div>

              <Link to="/menu" className="fh-text-link">
                Full Menu <FaArrowRight />
              </Link>
            </div>

            <div className="row">
              {foods.map((food, index) => (
                <div className="col-lg-4 col-md-6 mb-4" key={food.name}>
                  <div
                    className="fh-food-card"
                    style={{ "--card-delay": `${index * 0.12}s` }}
                  >
                    <div className="fh-food-image-wrap">
                      <img src={food.image} alt={food.name} />

                      <span className="fh-food-tag">{food.tag}</span>

                      <span className="fh-food-rating">
                        <FaStar /> {food.rating}
                      </span>
                    </div>

                    <div className="fh-food-details">
                      <h4>{food.name}</h4>
                      <p>{food.description}</p>

                      <div className="fh-food-bottom">
                        <strong>₹{food.price}</strong>

                        <Link
                          to="/menu"
                          className="fh-add-btn"
                        >
                          Explore <FaArrowRight />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* PROMO SECTION */}
        <section className="fh-promo">
          <div className="container">
            <div className="fh-promo-inner">

              <div>
                <span className="fh-label">A LITTLE SOMETHING FOR YOU</span>
                <h2>Good food makes every moment special.</h2>
                <p>
                  Explore our menu and discover your next favourite meal.
                </p>

                <Link to="/menu" className="fh-primary-btn">
                  Order Your Favourite <FaArrowRight />
                </Link>
              </div>

              <div className="fh-promo-emoji">🍔</div>

            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="fh-section fh-why">
          <div className="container">

            <div className="fh-section-heading justify-content-center text-center">
              <div>
                <span className="fh-label">WHY FOODHUB?</span>
                <h2>Food You Love, Service You Trust</h2>
                <p>We make every food experience special.</p>
              </div>
            </div>

            <div className="row">

              <div className="col-md-4 mb-4">
                <div className="fh-feature">
                  <div className="fh-feature-icon">🚀</div>
                  <h4>Lightning Fast</h4>
                  <p>Enjoy convenient and quick food delivery.</p>
                </div>
              </div>

              <div className="col-md-4 mb-4">
                <div className="fh-feature">
                  <div className="fh-feature-icon">🥗</div>
                  <h4>Fresh & Tasty</h4>
                  <p>Delicious meals made with fresh ingredients.</p>
                </div>
              </div>

              <div className="col-md-4 mb-4">
                <div className="fh-feature">
                  <div className="fh-feature-icon">❤️</div>
                  <h4>Made With Love</h4>
                  <p>Every order deserves care and attention.</p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* STATISTICS */}
        <section className="fh-stats">
          <div className="container">
            <div className="row text-center">

              <div className="col-6 col-md-3">
                <h2>500+</h2>
                <p>Happy Customers</p>
              </div>

              <div className="col-6 col-md-3">
                <h2>120+</h2>
                <p>Food Items</p>
              </div>

              <div className="col-6 col-md-3">
                <h2>50+</h2>
                <p>Food Categories</p>
              </div>

              <div className="col-6 col-md-3">
                <h2>24/7</h2>
                <p>Customer Support</p>
              </div>

            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="fh-final-cta">
          <div className="container text-center">
            <FaHeart className="fh-cta-heart" />
            <h2>Your next favourite meal is waiting!</h2>
            <p>Good food is just one click away.</p>

            <Link to="/menu" className="fh-primary-btn">
              Discover Food <FaArrowRight />
            </Link>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default Home;
