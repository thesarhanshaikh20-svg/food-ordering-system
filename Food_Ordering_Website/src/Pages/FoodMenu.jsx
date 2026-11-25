import { Link } from "react-router-dom";
import { useState } from "react";
import Swal from "sweetalert2";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import "../Styles/FoodMenu.css";

function FoodMenu() {
  const [search, setSearch] = useState("");

  const foods = [
    {
      id: 1,
      name: "Cheese Pizza",
      category: "Pizza",
      price: 299,
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",
    },
    {
      id: 2,
      name: "Veg Burger",
      category: "Burger",
      price: 199,
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
    },
    {
      id: 3,
      name: "White Sauce Pasta",
      category: "Pasta",
      price: 249,
      image:
        "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500",
    },
    {
      id: 4,
      name: "Cold Drink",
      category: "Drinks",
      price: 99,
      image:
        "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=500",
    },
  ];

  const filteredFoods = foods.filter((food) =>
    food.name.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (food) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
      ...food,
      quantity: 1,
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    Swal.fire({
      icon: "success",
      title: "Added To Cart",
      text: `${food.name} added successfully`,
      confirmButtonColor: "#ff6b35",
    });
  };

  return (
    <>
      <Navbar />

      <div className="food-menu">
        <div className="container">
          <div className="menu-header">
            <h1>🍽 Food Menu</h1>
            <p>Choose Your Favorite Food</p>
          </div>

          <div className="search-container">
            <input
              type="text"
              placeholder="Search Food..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="row">
            {filteredFoods.map((food) => (
              <div className="col-lg-3 col-md-6 mb-4" key={food.id}>
                <div className="food-card">
                  <img
                    src={food.image}
                    alt={food.name}
                    className="food-img"
                  />

                  <div className="food-content">
                    <span className="food-category">
                      {food.category}
                    </span>

                    <h4>{food.name}</h4>

                    <h5 className="food-price">
                      ₹{food.price}
                    </h5>

                    <div className="food-buttons">
                      <Link
                        to="/food-details"
                        className="details-btn"
                      >
                        Details
                      </Link>

                      <button
                        className="cart-btn"
                        onClick={() => addToCart(food)}
                      >
                        Add Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
}

export default FoodMenu;