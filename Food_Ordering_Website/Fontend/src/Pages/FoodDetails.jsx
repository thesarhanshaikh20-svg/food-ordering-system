
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import {
  FaStar,
  FaShoppingCart,
  FaMinus,
  FaPlus,
  FaArrowLeft,
} from "react-icons/fa";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import "../Styles/FoodDetails.css";

function FoodDetails() {
  const location = useLocation();
  const navigate = useNavigate();

  const fallbackFood = {
    id: 1,
    name: "Cheese Pizza",
    category: "Pizza",
    price: 299,
    rating: 4.8,
    image:
      "https://images.pexels.com/photos/5017806/pexels-photo-5017806.jpeg?auto=compress&cs=tinysrgb&w=600",
  };

  const food = location.state?.food || fallbackFood;

  const descriptions = {
    Pizza:
      "Delicious pizza prepared with fresh ingredients, rich cheese, soft dough and a crispy crust. Perfect for every occasion.",
    Burger:
      "A delicious burger made with a fresh bun, tasty patty, fresh vegetables and our special sauce.",
    Pasta:
      "Creamy and delicious pasta prepared with rich sauce, fresh ingredients and amazing flavours.",
    Drinks:
      "A refreshing drink prepared to give you a delicious and satisfying experience.",
    Snacks:
      "Crispy and tasty snacks made fresh with quality ingredients. Perfect for enjoying anytime.",
    Starter:
      "A flavourful Indian starter prepared with fresh spices and quality ingredients.",
    Dessert:
      "A delicious sweet treat made with rich ingredients to satisfy your dessert cravings.",
  };

  const description =
    descriptions[food.category] ||
    "A delicious food item prepared with fresh ingredients and amazing taste. Order now and enjoy!";

  const [quantity, setQuantity] = useState(1);

  const increaseQty = () => {
    setQuantity((previous) => previous + 1);
  };

  const decreaseQty = () => {
    setQuantity((previous) =>
      previous > 1 ? previous - 1 : 1
    );
  };

  const addToCart = () => {
    try {
      const savedCart = JSON.parse(
        localStorage.getItem("cart") || "[]"
      );

      const cart = Array.isArray(savedCart)
        ? savedCart
        : [];

      const existingItem = cart.find(
        (item) => item.id === food.id
      );

      if (existingItem) {
        existingItem.quantity =
          (existingItem.quantity || 1) + quantity;
      } else {
        cart.push({
          ...food,
          quantity,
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
        title: "Added To Cart!",
        text: `${quantity} x ${food.name} added successfully.`,
        confirmButtonColor: "#ff6b35",
      });
    } catch (error) {
      console.error("Add to cart error:", error);

      Swal.fire({
        icon: "error",
        title: "Something went wrong",
        text: "Unable to add product to cart.",
      });
    }
  };

  return (
    <>
      <Navbar />

      <section className="food-details-page">
        <div className="container">

          <button
            className="btn btn-outline-dark mb-4"
            onClick={() => navigate("/menu")}
          >
            <FaArrowLeft className="me-2" />
            Back to Menu
          </button>

          <div className="row align-items-center">

            <div className="col-lg-6 mb-4">
              <div className="food-details-image-wrapper">
                <img
                  src={food.image}
                  alt={food.name}
                  className="food-details-image"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://placehold.co/800x600?text=Food+Image";
                  }}
                />
              </div>
            </div>

            <div className="col-lg-6">

              <span className="food-badge">
                {food.category}
              </span>

              <h1 className="food-title">
                {food.name}
              </h1>

              <div className="food-rating">
                <FaStar color="#ffb400" />
                {" "}
                {food.rating} Rating
              </div>

              <h2 className="food-price">
                ₹{food.price}
              </h2>

              <p className="food-description">
                {description}
              </p>

              <div className="quantity-box">

                <button
                  type="button"
                  onClick={decreaseQty}
                  className="qty-btn"
                  disabled={quantity === 1}
                >
                  <FaMinus />
                </button>

                <span className="qty-value">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={increaseQty}
                  className="qty-btn"
                >
                  <FaPlus />
                </button>

              </div>

              <div className="total-price">
                Total: ₹{food.price * quantity}
              </div>

              <button
                type="button"
                className="add-cart-btn"
                onClick={addToCart}
              >
                <FaShoppingCart className="me-2" />
                Add To Cart
              </button>

            </div>

          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}

export default FoodDetails;
