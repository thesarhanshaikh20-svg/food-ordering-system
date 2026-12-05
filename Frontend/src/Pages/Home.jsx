
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaUtensils,
  FaTruck,
  FaHeart,
  FaStar,
  FaArrowRight,
  FaClock,
  FaLeaf,
  FaShieldAlt,
  FaSmile,
  FaShoppingCart,
  FaFire,
  FaCheckCircle,
  FaAward,
} from "react-icons/fa";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { getFoods, getCategories } from "../Services/api";
import "../Styles/Home.css";

// =========================
// HERO SLIDER IMAGES
// =========================

const heroImages = [
  "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=850&q=75",
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=850&q=75",
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=850&q=75",
  "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=850&q=75",
];

// =========================
// CATEGORY ICONS
// =========================

const categoryIcons = {
  pizza: "🍕",
  burger: "🍔",
  pasta: "🍝",
  biryani: "🍛",
  drink: "🥤",
  dessert: "🍰",
  chicken: "🍗",
  salad: "🥗",
  default: "🍽️",
};

const getCategoryIcon = (name = "") => {
  const categoryName = name.toLowerCase();

  const matchedKey = Object.keys(categoryIcons).find(
    (key) => key !== "default" && categoryName.includes(key)
  );

  return categoryIcons[matchedKey] || categoryIcons.default;
};

// =========================
// API RESPONSE HANDLER
// =========================

const extractList = (response) => {
  const data = response?.data ?? response;

  if (Array.isArray(data)) {
    return data;
  }

  if (Array.isArray(data?.results)) {
    return data.results;
  }

  return [];
};

// =========================
// IMAGE URL HANDLER
// =========================

const getImageUrl = (image) => {
  if (!image || typeof image !== "string") {
    return null;
  }

  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  return `http://127.0.0.1:8000${
    image.startsWith("/") ? image : `/${image}`
  }`;
};

// =========================
// ANIMATED COUNTER
// =========================

function AnimatedCounter({ end, suffix = "+" }) {
  const [count, setCount] = useState(0);
  const counterRef = useRef(null);

  useEffect(() => {
    const element = counterRef.current;

    if (!element) return;

    let animationFrame;
    let started = false;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || started) return;

        started = true;

        const duration = 1600;
        const startTime = performance.now();

        const animate = (currentTime) => {
          const progress = Math.min(
            (currentTime - startTime) / duration,
            1
          );

          const easedProgress = 1 - Math.pow(1 - progress, 3);

          setCount(Math.floor(easedProgress * end));

          if (progress < 1) {
            animationFrame = requestAnimationFrame(animate);
          }
        };

        animationFrame = requestAnimationFrame(animate);
        observer.disconnect();
      },
      { threshold: 0.3 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [end]);

  return (
    <h2 ref={counterRef}>
      {count.toLocaleString()}
      {suffix}
    </h2>
  );
}

// =========================
// HOME COMPONENT
// =========================

function Home() {
  const [activeHero, setActiveHero] = useState(0);
  const [foods, setFoods] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");

  // =========================
  // LOAD DATABASE DATA
  // =========================

  useEffect(() => {
    let isMounted = true;

    const loadHomeData = async () => {
      try {
        setLoading(true);
        setApiError("");

        const [foodResponse, categoryResponse] = await Promise.all([
          getFoods(),
          getCategories(),
        ]);

        if (!isMounted) return;

        const foodList = extractList(foodResponse);
        const categoryList = extractList(categoryResponse);

        const availableFoods = foodList
          .filter((food) => food.is_available === true)
          .sort(
            (a, b) =>
              new Date(b.created_at || 0).getTime() -
              new Date(a.created_at || 0).getTime()
          );

        const activeCategories = categoryList.filter(
          (category) => category.is_active === true
        );

        setFoods(availableFoods);
        setCategories(activeCategories);
      } catch (error) {
        console.error("Home page API error:", error);

        if (isMounted) {
          setApiError("Unable to load menu data. Please try again later.");
          setFoods([]);
          setCategories([]);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadHomeData();

    return () => {
      isMounted = false;
    };
  }, []);

  // =========================
  // HERO IMAGE PRELOADING
  // =========================

  useEffect(() => {
    heroImages.forEach((image) => {
      const img = new Image();
      img.src = image;
    });
  }, []);

  // =========================
  // HERO AUTO SLIDER
  // =========================

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveHero((previous) => (previous + 1) % heroImages.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  // =========================
  // POPULAR FOODS
  // =========================

  const popularFoods = foods.slice(0, 4);

  // =========================
  // CATEGORY FOOD COUNT
  // =========================

  const getCategoryFoodCount = (categoryId) => {
    return foods.filter((food) => {
      const foodCategory =
        typeof food.category === "object"
          ? food.category?.id
          : food.category;

      return Number(foodCategory) === Number(categoryId);
    }).length;
  };

  // =========================
  // RENDER
  // =========================

  return (
    <div className="foodhub-home">
      <Navbar />

      {/* =========================
          HERO SECTION
      ========================= */}

      <section className="fh-hero">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="fh-hero-content">
                <div className="fh-eyebrow">
                  <FaFire />
                  FRESH FOOD, HAPPY MOOD
                </div>

                <h1>
                  Delicious Food,
                  <span>Delivered Fresh.</span>
                </h1>

                <p>
                  Enjoy your favourite meals made with fresh ingredients.
                  Order delicious food online and get it delivered right
                  to your doorstep.
                </p>

                <div className="fh-hero-actions">
                  <Link to="/menu" className="fh-primary-btn">
                    Explore Menu <FaArrowRight />
                  </Link>

                  <Link to="/menu" className="fh-secondary-btn">
                    <FaUtensils /> Order Now
                  </Link>
                </div>

                <div className="fh-trust-row">
                  <div>
                    <FaStar className="fh-star" />
                    <strong>4.8/5 Rating</strong>
                    <small>Customer Reviews</small>
                  </div>

                  <div>
                    <FaCheckCircle />
                    <strong>Fresh Food</strong>
                    <small>Quality Ingredients</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="fh-hero-visual">
                <div className="fh-image-circle"></div>

                <img
                  key={activeHero}
                  src={heroImages[activeHero]}
                  alt="Delicious food"
                  className="fh-hero-image"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  width="850"
                  height="850"
                />

                <div className="fh-floating-card fh-card-top">
                  <span>⭐</span>
                  <div>
                    <strong>Top Rated</strong>
                    <small>Delicious Meals</small>
                  </div>
                </div>

                <div className="fh-floating-card fh-card-bottom">
                  <span>🚀</span>
                  <div>
                    <strong>Fast Delivery</strong>
                    <small>At Your Doorstep</small>
                  </div>
                </div>

                <div className="fh-hero-decoration"></div>
              </div>

              <div className="fh-slider-dots">
                {heroImages.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    aria-label={`Show slide ${index + 1}`}
                    className={activeHero === index ? "active" : ""}
                    onClick={() => setActiveHero(index)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          BENEFITS SECTION
      ========================= */}

      <section className="fh-benefits">
        <div className="container">
          <div className="fh-benefits-header">
            <span className="fh-label">OUR BENEFITS</span>
            <h2>Why FoodHub?</h2>
            <p>
              We make food ordering simple, convenient and enjoyable.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="fh-benefit-card">
                <div className="fh-benefit-icon">
                  <FaLeaf />
                </div>
                <h4>Fresh Ingredients</h4>
                <p>
                  We focus on fresh ingredients and delicious meals
                  prepared with care.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="fh-benefit-card">
                <div className="fh-benefit-icon">
                  <FaTruck />
                </div>
                <h4>Fast Delivery</h4>
                <p>
                  Get your favourite food delivered conveniently to
                  your doorstep.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="fh-benefit-card">
                <div className="fh-benefit-icon">
                  <FaShieldAlt />
                </div>
                <h4>Quality Service</h4>
                <p>
                  Your satisfaction matters. We aim to provide a smooth
                  ordering experience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          CATEGORIES SECTION
      ========================= */}

      <section className="fh-section fh-categories">
        <div className="container">
          <div className="fh-section-heading">
            <div>
              <span className="fh-label">EXPLORE MENU</span>
              <h2>Browse Categories</h2>
              <p>Find something delicious for every craving.</p>
            </div>

            <Link to="/menu" className="fh-text-link">
              View All <FaArrowRight />
            </Link>
          </div>

          <div className="row g-4">
            {categories.length > 0 ? (
              categories.map((category, index) => (
                <div
                  className="col-6 col-md-4 col-lg-3"
                  key={category.id}
                  style={{ "--card-delay": `${index * 0.1}s` }}
                >
                  <Link
                    to={`/menu?category=${category.id}`}
                    className="fh-category-card"
                  >
                    <span className="fh-category-icon">
                      {getCategoryIcon(category.name)}
                    </span>

                    <h4>{category.name}</h4>

                    <small>
                      {getCategoryFoodCount(category.id)} Items
                    </small>
                  </Link>
                </div>
              ))
            ) : (
              <div className="col-12 text-center">
                <p>
                  {loading
                    ? "Loading categories..."
                    : "No categories available right now."}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =========================
          POPULAR DISHES SECTION
      ========================= */}

      <section className="fh-section fh-popular">
        <div className="container">
          <div className="fh-section-heading">
            <div>
              <span className="fh-label">CUSTOMER FAVOURITES</span>
              <h2>Popular Dishes</h2>
              <p>Discover some of our latest delicious meals.</p>
            </div>

            <Link to="/menu" className="fh-text-link">
              View Full Menu <FaArrowRight />
            </Link>
          </div>

          <div className="row g-4">
            {loading ? (
              <div className="col-12 text-center py-4">
                <p>Loading delicious dishes...</p>
              </div>
            ) : apiError ? (
              <div className="col-12 text-center py-4">
                <p>{apiError}</p>
              </div>
            ) : popularFoods.length > 0 ? (
              popularFoods.map((food, index) => {
                const imageUrl = getImageUrl(food.image);

                return (
                  <div
                    className="col-md-6 col-lg-3"
                    key={food.id}
                    style={{ "--card-delay": `${index * 0.1}s` }}
                  >
                    <div className="fh-food-card">
                      <div className="fh-food-image-wrap">
                        {imageUrl && (
                          <img
                            src={imageUrl}
                            alt={food.name}
                            loading="lazy"
                            decoding="async"
                            onError={(event) => {
                              event.currentTarget.style.display = "none";
                            }}
                          />
                        )}

                        <span className="fh-food-tag">
                          Popular
                        </span>

                        <span className="fh-food-rating">
                          <FaStar /> 4.8
                        </span>
                      </div>

                      <div className="fh-food-details">
                        <h4>{food.name}</h4>

                        <p>
                          {food.description || "Delicious food made fresh for you."}
                        </p>

                        <div className="fh-food-bottom">
                          <strong>₹{Number(food.price).toFixed(2)}</strong>

                          <Link
                            to={`/food/${food.id}`}
                            className="fh-add-btn"
                          >
                            <FaShoppingCart /> View
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="col-12 text-center py-4">
                <p>No popular dishes available right now.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =========================
          PROMO SECTION
      ========================= */}

      <section className="fh-promo">
        <div className="container">
          <div className="fh-promo-inner">
            <div>
              <span className="fh-label">FOODHUB SPECIAL</span>

              <h2>
                Good Food Makes Every Moment Better!
              </h2>

              <p>
                Explore our menu and discover your next favourite meal.
              </p>

              <Link to="/menu" className="fh-primary-btn">
                Order Your Food <FaArrowRight />
              </Link>
            </div>

            <div className="fh-promo-emoji">🍔</div>
          </div>
        </div>
      </section>

      {/* =========================
          WHY CHOOSE US
      ========================= */}

      <section className="fh-section fh-why">
        <div className="container">
          <div className="fh-benefits-header">
            <span className="fh-label">THE FOODHUB EXPERIENCE</span>
            <h2>Made For Food Lovers</h2>
            <p>
              Everything you need for a convenient food ordering
              experience.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-6 col-lg-3">
              <div className="fh-feature">
                <div className="fh-feature-icon">🍽️</div>
                <h4>Wide Food Choices</h4>
                <p>
                  Explore different dishes and find your favourites.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="fh-feature">
                <div className="fh-feature-icon">
                  <FaClock />
                </div>
                <h4>Easy Ordering</h4>
                <p>
                  Place your food orders in just a few simple steps.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="fh-feature">
                <div className="fh-feature-icon">
                  <FaSmile />
                </div>
                <h4>Happy Customers</h4>
                <p>
                  We work to make every food experience enjoyable.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="fh-feature">
                <div className="fh-feature-icon">
                  <FaAward />
                </div>
                <h4>Quality Food</h4>
                <p>
                  Enjoy tasty meals with attention to quality.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          STATS SECTION
      ========================= */}

      <section className="fh-stats">
        <div className="container">
          <div className="row g-4 text-center">
            <div className="col-6 col-lg-3">
              <div className="fh-stat-card">
                <AnimatedCounter end={1000} />
                <p>Happy Customers</p>
              </div>
            </div>

            <div className="col-6 col-lg-3">
              <div className="fh-stat-card">
                <AnimatedCounter end={100} />
                <p>Food Items</p>
              </div>
            </div>

            <div className="col-6 col-lg-3">
              <div className="fh-stat-card">
                <AnimatedCounter end={50} />
                <p>Food Categories</p>
              </div>
            </div>

            <div className="col-6 col-lg-3">
              <div className="fh-stat-card">
                <AnimatedCounter end={24} suffix="/7" />
                <p>Online Ordering</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          FINAL CTA
      ========================= */}

      <section className="fh-final-cta">
        <div className="container text-center">
          <div className="fh-cta-heart">
            <FaHeart />
          </div>

          <span className="fh-label">YOUR NEXT MEAL IS WAITING</span>

          <h2>Ready To Taste Something Amazing?</h2>

          <p>
            Explore our menu, choose your favourite food and order today.
          </p>

          <Link to="/menu" className="fh-primary-btn">
            Explore Food Menu <FaArrowRight />
          </Link>
        </div>
      </section>

      {/* =========================
          DEVELOPER CREDIT
      ========================= */}

      <div className="fh-developer-credit">
        <p>
          Made with <FaHeart /> by <strong>Sarhan</strong>
        </p>

        <span>
          © {new Date().getFullYear()} FoodHub. All Rights Reserved.
        </span>
      </div>

      <Footer />
    </div>
  );
}

export default Home;
  