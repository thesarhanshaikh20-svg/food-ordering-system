import { useState } from "react";
import Swal from "sweetalert2";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import "../Styles/FoodDetails.css";

function FoodDetails() {
  const [quantity, setQuantity] = useState(1);

  const food = {
    id: 1,
    name: "Cheese Pizza",
    category: "Pizza",
    price: 299,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1000",
    description:
      "Delicious cheese pizza made with fresh ingredients, extra cheese, soft dough and crispy crust. Perfect for lunch, dinner and special occasions.",
  };

  const increaseQty = () => {
    setQuantity(quantity + 1);
  };

  const decreaseQty = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const addToCart = () => {
    const cart =
      JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
      ...food,
      quantity,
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

  return (
    <>
      <Navbar />

      <section className="food-details-page">
        <div className="container">

          <div className="row align-items-center">

            <div className="col-lg-6 mb-4">
              <img
                src={food.image}
                alt={food.name}
                className="food-details-image"
              />
            </div>

            <div className="col-lg-6">

              <span className="food-badge">
                {food.category}
              </span>

              <h1 className="food-title">
                {food.name}
              </h1>

              <div className="food-rating">
                ⭐ {food.rating} Rating
              </div>

              <h2 className="food-price">
                ₹{food.price}
              </h2>

              <p className="food-description">
                {food.description}
              </p>

              <div className="quantity-box">

                <button
                  onClick={decreaseQty}
                  className="qty-btn"
                >
                  -
                </button>

                <span className="qty-value">
                  {quantity}
                </span>

                <button
                  onClick={increaseQty}
                  className="qty-btn"
                >
                  +
                </button>

              </div>

              <div className="total-price">
                Total: ₹
                {food.price * quantity}
              </div>

              <button
                className="add-cart-btn"
                onClick={addToCart}
              >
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