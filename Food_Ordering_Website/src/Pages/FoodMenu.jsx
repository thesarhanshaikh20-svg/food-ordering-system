import { useState } from "react";
import { Link } from "react-router-dom";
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
      rating: 4.8,
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 2,
      name: "Farmhouse Pizza",
      category: "Pizza",
      price: 399,
      rating: 4.9,
      image:
        "https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 3,
      name: "Veg Burger",
      category: "Burger",
      price: 199,
      rating: 4.7,
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 4,
      name: "Cheese Burger",
      category: "Burger",
      price: 249,
      rating: 4.8,
      image:
        "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 5,
      name: "White Sauce Pasta",
      category: "Pasta",
      price: 249,
      rating: 4.6,
      image:
        "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 6,
      name: "Cold Coffee",
      category: "Drinks",
      price: 149,
      rating: 4.7,
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 7,
      name: "French Fries",
      category: "Snacks",
      price: 129,
      rating: 4.5,
      image:
        "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 8,
      name: "Paneer Tikka",
      category: "Starter",
      price: 299,
      rating: 4.9,
      image:
        "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 9,
      name: "Chocolate Cake",
      category: "Dessert",
      price: 199,
      rating: 4.8,
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 10,
      name: "Mango Shake",
      category: "Drinks",
      price: 169,
      rating: 4.7,
      image:
        "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80",
    },
  ];

  const addToCart = (food) => {
    const cart =
      JSON.parse(localStorage.getItem("cart")) || [];

    const existingItem = cart.find(
      (item) => item.id === food.id
    );

    if (existingItem) {
      existingItem.quantity =
        (existingItem.quantity || 1) + 1;
    } else {
      cart.push({
        ...food,
        quantity: 1,
      });
    }

    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );

    window.dispatchEvent(
      new Event("cartUpdated")
    );

    Swal.fire({
      icon: "success",
      title: "Added To Cart",
      text: `${food.name} added successfully`,
      timer: 1200,
      showConfirmButton: false,
    });
  };

  const filteredFoods = foods.filter((food) =>
    food.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <section className="food-menu">
        <div className="container">

          <div className="menu-header">
            <h1>Food Menu</h1>
            <p>
              Choose Your Favorite Food
            </p>
          </div>

          <div className="search-container">
            <input
              type="text"
              className="search-input"
              placeholder="Search Food..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />
          </div>

          <div className="row">

            {filteredFoods.map((food) => (
              <div
                className="col-lg-3 col-md-6 mb-4"
                key={food.id}
              >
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

                    <small>
                      ⭐ {food.rating}
                    </small>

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
                        onClick={() =>
                          addToCart(food)
                        }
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
      </section>

      <Footer />
    </>
  );
}

export default FoodMenu;