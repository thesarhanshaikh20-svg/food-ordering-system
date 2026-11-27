import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import { getFoods } from "../Services/api";

import "../Styles/FoodMenu.css";

function FoodMenu() {
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState("");

  const loadFoods = async () => {
    try {
      const response =
        await getFoods();

      setFoods(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadFoods();
  }, []);

  const addToCart = (food) => {
    const cart =
      JSON.parse(
        localStorage.getItem("cart")
      ) || [];

    cart.push({
      ...food,
      quantity: 1,
    });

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
      confirmButtonColor: "#ff6b35",
    });
  };

  const filteredFoods =
    foods.filter((food) =>
      food.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <>
      <Navbar />

      <div className="food-menu">

        <div className="container">

          <div className="menu-header">

            <h1>
              🍽 Food Menu
            </h1>

            <p>
              Choose Your Favorite Food
            </p>

          </div>

          <div className="search-container">

            <input
              type="text"
              placeholder="Search Food..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              className="search-input"
            />

          </div>

          <div className="row">

            {filteredFoods.map(
              (food) => (
                <div
                  className="col-lg-3 col-md-6 mb-4"
                  key={
                    food.id
                  }
                >
                  <div className="food-card">

                    <img
                      src={
                        food.image ||
                        "https://via.placeholder.com/400x250"
                      }
                      alt={
                        food.name
                      }
                      className="food-img"
                    />

                    <div className="food-content">

                      <span className="food-category">
                        {
                          food.category_name
                        }
                      </span>

                      <h4>
                        {
                          food.name
                        }
                      </h4>

                      <h5 className="food-price">
                        ₹
                        {
                          food.price
                        }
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
                            addToCart(
                              food
                            )
                          }
                        >
                          Add Cart
                        </button>

                      </div>

                    </div>

                  </div>
                </div>
              )
            )}

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default FoodMenu;