
import { useEffect, useMemo, useState } from "react";
import Swal from "sweetalert2";
import { FaSearch, FaUtensils } from "react-icons/fa";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import Foodcard from "../Components/Foodcard";
import API from "../Services/api";
import "../Styles/FoodMenu.css";

function FoodMenu() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [foods, setFoods] = useState([]);
  const [categories, setCategories] = useState(["All"]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch foods and categories from Django backend
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError("");

        const [foodResponse, categoryResponse] = await Promise.all([
          API.get("foods/"),
          API.get("categories/"),
        ]);

        const categoryData = categoryResponse.data;
        const foodData = foodResponse.data;

        const categoryList = Array.isArray(categoryData)
          ? categoryData
          : categoryData.results || [];

        const foodList = Array.isArray(foodData)
          ? foodData
          : foodData.results || [];

        const formattedFoods = foodList
          .filter((food) => food.is_available)
          .map((food) => {
            const category = categoryList.find(
              (item) => String(item.id) === String(food.category)
            );

            return {
              ...food,
              category: category?.name || "Other",
              price: Number(food.price) || 0,
              rating: 4.5,
              image:
                food.image ||
                "https://placehold.co/600x400?text=FoodHub",
            };
          });

        setFoods(formattedFoods);

        const categoryNames = categoryList
          .filter((category) => category.is_active)
          .map((category) => category.name);

        setCategories(["All", ...new Set(categoryNames)]);
      } catch (error) {
        console.error("Unable to load menu:", error);

        setError(
          "Unable to load food items. Please check your backend server."
        );
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Search and category filtering
  const filteredFoods = useMemo(() => {
    return foods.filter((food) => {
      const matchesSearch = food.name
        .toLowerCase()
        .includes(search.toLowerCase().trim());

      const matchesCategory =
        selectedCategory === "All" ||
        food.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [foods, search, selectedCategory]);

  // Add food to cart
  const addToCart = (food) => {
    try {
      const savedCart = JSON.parse(
        localStorage.getItem("cart") || "[]"
      );

      const cart = Array.isArray(savedCart) ? savedCart : [];

      const existingItem = cart.find(
        (item) => String(item.id) === String(food.id)
      );

      if (existingItem) {
        existingItem.quantity =
          (Number(existingItem.quantity) || 1) + 1;
      } else {
        cart.push({ ...food, quantity: 1 });
      }

      localStorage.setItem("cart", JSON.stringify(cart));

      window.dispatchEvent(new Event("cartUpdated"));

      Swal.fire({
        icon: "success",
        title: "Added to Cart!",
        text: `${food.name} added successfully.`,
        timer: 1300,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error("Cart error:", error);

      Swal.fire({
        icon: "error",
        title: "Unable to Add Item",
        text: "Please try again.",
      });
    }
  };

  return (
    <>
      <Navbar />

      <section className="food-menu">
        <div className="container">
          <div className="menu-header text-center">
            <span className="badge bg-warning text-dark mb-3">
              <FaUtensils className="me-2" />
              OUR MENU
            </span>

            <h1>Explore Our Delicious Food</h1>

            <p>
              Fresh ingredients, amazing taste and
              delicious meals made just for you.
            </p>
          </div>

          <div className="search-container">
            <div className="position-relative">
              <FaSearch
                className="position-absolute"
                style={{
                  left: "18px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#888",
                }}
              />

              <input
                type="text"
                className="search-input"
                placeholder="Search your favourite food..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div
                className="spinner-border text-warning"
                role="status"
              />
              <p className="mt-3">Loading delicious food...</p>
            </div>
          ) : error ? (
            <div className="text-center py-5">
              <h3>Unable to Load Menu</h3>
              <p className="text-danger">{error}</p>

              <button
                className="btn btn-warning"
                onClick={() => window.location.reload()}
              >
                Try Again
              </button>
            </div>
          ) : (
            <>
              <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`btn ${
                      selectedCategory === category
                        ? "btn-dark"
                        : "btn-outline-dark"
                    } rounded-pill px-4`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
                <h4 className="mb-0">
                  {selectedCategory === "All"
                    ? "Popular Food Items"
                    : selectedCategory}
                </h4>

                <span className="text-muted">
                  {filteredFoods.length} items found
                </span>
              </div>

              <div className="row align-items-start">
                {filteredFoods.length === 0 ? (
                  <div className="col-12 text-center py-5">
                    <h3>😕 No Food Found</h3>

                    <p className="text-muted">
                      Try another food name or category.
                    </p>

                    <button
                      type="button"
                      className="btn btn-warning"
                      onClick={() => {
                        setSearch("");
                        setSelectedCategory("All");
                      }}
                    >
                      Clear Filters
                    </button>
                  </div>
                ) : (
                  filteredFoods.map((food) => (
                    <div
                      className="col-lg-3 col-md-6 mb-4 align-self-start"
                      key={food.id}
                    >
                      <Foodcard
                        food={food}
                        onAddToCart={addToCart}
                      />
                    </div>
                  ))
                )}
              </div>
            </>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default FoodMenu;
