
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaStar,
  FaClock,
  FaTruck,
  FaLeaf,
  FaUtensils,
  FaHeart,
} from "react-icons/fa";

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
    price: 299,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=75",
    tag: "Bestseller",
    description: "Delicious cheesy pizza with fresh toppings.",
  },
  {
    name: "Classic Burger",
    price: 199,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=75",
    tag: "Popular",
    description: "Juicy burger with fresh vegetables and sauce.",
  },
  {
    name: "Creamy Pasta",
    price: 249,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=600&q=75",
    tag: "Chef's Choice",
    description: "Creamy and delicious pasta made with love.",
  },
];

const heroImages = [
  {
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=850&q=75",
    alt: "Freshly prepared pizza",
  },
  {
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=850&q=75",
    alt: "Delicious fresh burger",
  },
  {
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=850&q=75",
    alt: "Creamy Italian pasta",
  },
  {
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=850&q=75",
    alt: "Fresh and healthy food bowl",
  },
];

// Animated counter component
function AnimatedCounter({ value, suffix = "+" }) {
  const [count, setCount] = useState(0);
  const counterRef = useRef(null);

  useEffect(() => {
    const element = counterRef.current;
    if (!element) return;

    let animationFrame;
    let started = false;

    const startCounter = () => {
      if (started) return;
      started = true;

      const duration = 1800;
      const startTime = performance.now();

      const updateCounter = (currentTime) => {
        const progress = Math.min(
          (currentTime - startTime) / duration,
          1
        );

        const easedProgress = 1 - Math.pow(1 - progress, 3);
        setCount(Math.floor(easedProgress * value));

        if (progress < 1) {
          animationFrame = requestAnimationFrame(updateCounter);
        } else {
          setCount(value);
        }
      };

      animationFrame = requestAnimationFrame(updateCounter);
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            startCounter();
            observer.disconnect();
          }
        },
        { threshold: 0.3 }
      );

      observer.observe(element);

      return () => {
        observer.disconnect();
        cancelAnimationFrame(animationFrame);
      };
    }

    startCounter();

    return () => cancelAnimationFrame(animationFrame);
  }, [value]);

  return (
    <h2 ref={counterRef}>
      {count}
      {suffix}
    </h2>
  );
}

function Home() {
  const [activeHero, setActiveHero] = useState(0);

  // Preload only the next hero image in the background
  useEffect(() => {
    const nextIndex = (activeHero + 1) % heroImages.length;
    const nextImage = new Image();

    nextImage.src = heroImages[nextIndex].image;
  }, [activeHero]);

  // Automatically change hero image every 4 seconds
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (prefersReducedMotion.matches) return;

    const interval = setInterval(() => {
      setActiveHero((previous) => (previous + 1) % heroImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Navbar />

      <main className="foodhub-home">
        {/* HERO SECTION */}
        <section className="fh-hero">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6">
                <div className="fh-hero-content">
                  <span className="fh-eyebrow">
                    <FaUtensils />
                    FRESH FOOD, HAPPY MOOD
                  </span>

                  <h1>
                    Delicious Food,
                    <span>Delivered Fresh.</span>
                  </h1>

                  <p>
                    Enjoy delicious meals made with fresh ingredients.
                    Order your favourite food and get it delivered right
                    to your doorstep.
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
              </div>

              <div className="col-lg-6">
                <div className="fh-hero-visual">
                  <div className="fh-image-circle"></div>

                  <img
                    key={heroImages[activeHero].image}
                    src={heroImages[activeHero].image}
                    alt={heroImages[activeHero].alt}
                    className="fh-hero-image"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />

                  <div className="fh-floating-card fh-card-top">
                    <span>⭐</span>
                    <div>
                      <strong>Top Rated</strong>
                      <small>Best food quality</small>
                    </div>
                  </div>

                  <div className="fh-floating-card fh-card-bottom">
                    <span>🚀</span>
                    <div>
                      <strong>Fast Delivery</strong>
                      <small>At your doorstep</small>
                    </div>
                  </div>

                  <div className="fh-hero-decoration"></div>
                </div>

                <div
                  className="fh-slider-dots"
                  aria-label="Hero image selection"
                >
                  {heroImages.map((item, index) => (
                    <button
                      key={item.image}
                      type="button"
                      className={activeHero === index ? "active" : ""}
                      onClick={() => setActiveHero(index)}
                      aria-label={`Show food image ${index + 1}`}
                      aria-pressed={activeHero === index}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BENEFITS SECTION */}
        <section className="fh-benefits">
          <div className="container">
            <div className="row">
              <div className="col-md-4">
                <div className="fh-benefit">
                  <FaTruck />
                  <span>Fast & Reliable Delivery</span>
                </div>
              </div>

              <div className="col-md-4">
                <div className="fh-benefit">
                  <FaLeaf />
                  <span>Fresh Ingredients</span>
                </div>
              </div>

              <div className="col-md-4">
                <div className="fh-benefit">
                  <FaUtensils />
                  <span>Quality Food Every Time</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CATEGORIES SECTION */}
        <section className="fh-section fh-categories">
          <div className="container">
            <div className="fh-section-heading">
              <div>
                <span className="fh-label">EXPLORE CATEGORIES</span>
                <h2>What are you craving today?</h2>
                <p>Find your favourite food from our popular categories.</p>
              </div>

              <Link to="/menu" className="fh-text-link">
                View All <FaArrowRight />
              </Link>
            </div>

            <div className="row g-4">
              {categories.map((category, index) => (
                <div
                  className="col-6 col-md-3"
                  key={category.name}
                  style={{ "--card-delay": `${index * 0.12}s` }}
                >
                  <Link to="/menu" className="fh-category-card">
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

        {/* POPULAR FOOD SECTION */}
        <section className="fh-section fh-popular">
          <div className="container">
            <div className="fh-section-heading">
              <div>
                <span className="fh-label">CUSTOMER FAVOURITES</span>
                <h2>Popular Dishes</h2>
                <p>Delicious dishes loved by our customers.</p>
              </div>

              <Link to="/menu" className="fh-text-link">
                Explore Menu <FaArrowRight />
              </Link>
            </div>

            <div className="row g-4">
              {foods.map((food, index) => (
                <div
                  className="col-md-6 col-lg-4"
                  key={food.name}
                  style={{ "--card-delay": `${index * 0.12}s` }}
                >
                  <div className="fh-food-card">
                    <div className="fh-food-image-wrap">
                      <img
                        src={food.image}
                        alt={food.name}
                        loading="lazy"
                        decoding="async"
                      />

                      <span className="fh-food-tag">
                        {food.tag}
                      </span>

                      <span className="fh-food-rating">
                        <FaStar /> {food.rating}
                      </span>
                    </div>

                    <div className="fh-food-details">
                      <h4>{food.name}</h4>
                      <p>{food.description}</p>

                      <div className="fh-food-bottom">
                        <strong>₹{food.price}</strong>

                        <Link to="/menu" className="fh-add-btn">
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
                <span className="fh-label">GOOD FOOD, GOOD MOOD</span>
                <h2>Great Food Is Always A Good Idea!</h2>
                <p>
                  Treat yourself to something delicious today.
                  Your favourite meal is just a click away.
                </p>

                <Link to="/menu" className="fh-primary-btn">
                  Order Now <FaArrowRight />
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
                <h2>Why Choose Us</h2>
                <p>
                  We make every food experience simple, fresh and enjoyable.
                </p>
              </div>
            </div>

            <div className="row g-4">
              <div className="col-md-4">
                <div className="fh-feature">
                  <div className="fh-feature-icon">🚀</div>
                  <h4>Fast Delivery</h4>
                  <p>
                    Get your favourite meals delivered fresh and on time.
                  </p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="fh-feature">
                  <div className="fh-feature-icon">🥗</div>
                  <h4>Fresh Ingredients</h4>
                  <p>
                    We believe great food starts with fresh ingredients.
                  </p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="fh-feature">
                  <div className="fh-feature-icon">❤️</div>
                  <h4>Made With Love</h4>
                  <p>
                    Every meal is selected to make your day more delicious.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STATISTICS SECTION */}
        <section className="fh-stats">
          <div className="container">
            <div className="row text-center g-4">
              <div className="col-6 col-lg-3">
                <AnimatedCounter value={500} />
                <p>Happy Customers</p>
              </div>

              <div className="col-6 col-lg-3">
                <AnimatedCounter value={120} />
                <p>Food Items</p>
              </div>

              <div className="col-6 col-lg-3">
                <AnimatedCounter value={50} />
                <p>Food Categories</p>
              </div>

              <div className="col-6 col-lg-3">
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

            <h2>Ready To Enjoy Something Delicious?</h2>

            <p>
              Explore our menu and discover your next favourite meal.
            </p>

            <Link to="/menu" className="fh-primary-btn">
              Discover Food <FaArrowRight />
            </Link>
          </div>
        </section>
      </main>

      <Footer />

      {/* DEVELOPER CREDIT */}
      <div className="fh-developer-credit">
        <p>
          Crafted with <FaHeart /> by <strong>Sarhan</strong>
        </p>
        <span>Made for the love of good food.</span>
      </div>
    </>
  );
}

export default Home;
