
import { useEffect, useMemo, useState } from "react";
import Swal from "sweetalert2";
import {
  FaSearch,
  FaUtensils,
} from "react-icons/fa";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import Foodcard from "../Components/Foodcard";

import "../Styles/FoodMenu.css";

// Default food items
const defaultFoods = [
  {
    id: 1,
    name: "Cheese Pizza",
    category: "Pizza",
    price: 299,
    rating: 4.8,
    image: "https://images.pexels.com/photos/5017806/pexels-photo-5017806.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 2,
    name: "Farmhouse Pizza",
    category: "Pizza",
    price: 399,
    rating: 4.9,
    image: "https://images.pexels.com/photos/13350094/pexels-photo-13350094.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 3,
    name: "Veg Burger",
    category: "Burger",
    price: 199,
    rating: 4.7,
    image: "https://images.pexels.com/photos/5639696/pexels-photo-5639696.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 4,
    name: "Cheese Burger",
    category: "Burger",
    price: 249,
    rating: 4.8,
    image: "https://images.pexels.com/photos/4109268/pexels-photo-4109268.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 5,
    name: "White Sauce Pasta",
    category: "Pasta",
    price: 249,
    rating: 4.6,
    image: "https://images.pexels.com/photos/2092906/pexels-photo-2092906.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 6,
    name: "Cold Coffee",
    category: "Drinks",
    price: 149,
    rating: 4.7,
    image: "https://images.pexels.com/photos/4913342/pexels-photo-4913342.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 7,
    name: "French Fries",
    category: "Snacks",
    price: 129,
    rating: 4.5,
    image: "https://images.pexels.com/photos/4109268/pexels-photo-4109268.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 8,
    name: "Paneer Tikka",
    category: "Starter",
    price: 299,
    rating: 4.9,
    image: "https://images.pexels.com/photos/30749026/pexels-photo-30749026.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 9,
    name: "Chocolate Cake",
    category: "Dessert",
    price: 199,
    rating: 4.8,
    image: "https://images.pexels.com/photos/30822780/pexels-photo-30822780.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 10,
    name: "Mango Shake",
    category: "Drinks",
    price: 169,
    rating: 4.7,
    image: "https://images.pexels.com/photos/7937485/pexels-photo-7937485.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
];

// Safely read localStorage data
const getLocalData = (key) => {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error(`Unable to read ${key}:`, error);
    return [];
  }
};

function FoodMenu() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [adminFoods, setAdminFoods] = useState([]);
  const [adminCategories, setAdminCategories] = useState([]);

  // Load admin foods and categories
  useEffect(() => {
    const loadAdminData = () => {
      setAdminFoods(getLocalData("foods"));
      setAdminCategories(getLocalData("categories"));
    };

    loadAdminData();

    // Update when admin changes data in the same tab
    window.addEventListener("adminDataUpdated", loadAdminData);

    // Update when localStorage changes in another tab
    window.addEventListener("storage", loadAdminData);

    return () => {
      window.removeEventListener("adminDataUpdated", loadAdminData);
      window.removeEventListener("storage", loadAdminData);
    };
  }, []);

  // Convert admin food data into customer menu format
  const formattedAdminFoods = useMemo(() => {
    return adminFoods
      .filter(
        (food) =>
          food.status !== false &&
          food.status !== "false"
      )
      .map((food) => {
        const category = adminCategories.find(
          (item) => String(item.id) === String(food.category)
        );

        return {
          ...food,
          category:
            food.category_name ||
            category?.name ||
            (typeof food.category === "string"
              ? food.category
              : "Other"),
          price: Number(food.price) || 0,
          rating: Number(food.rating) || 4.5,
          image:
            food.image ||
            "https://placehold.co/600x400?text=FoodHub",
        };
      });
  }, [adminFoods, adminCategories]);

  // Combine default foods and admin-added foods
  const allFoods = useMemo(() => {
    return [...defaultFoods, ...formattedAdminFoods];
  }, [formattedAdminFoods]);

  // Create dynamic category list
  const categories = useMemo(() => {
    const foodCategories = allFoods.map((food) => food.category);
    const savedCategories = adminCategories.map(
      (category) => category.name
    );

    return [
      "All",
      ...new Set([...foodCategories, ...savedCategories].filter(Boolean)),
    ];
  }, [allFoods, adminCategories]);

  // Search and category filtering
  const filteredFoods = useMemo(() => {
    return allFoods.filter((food) => {
      const matchesSearch = food.name
        .toLowerCase()
        .includes(search.toLowerCase().trim());

      const matchesCategory =
        selectedCategory === "All" ||
        food.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [allFoods, search, selectedCategory]);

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
        </div>
      </section>

      <Footer />
    </>
  );
}

export default FoodMenu;
