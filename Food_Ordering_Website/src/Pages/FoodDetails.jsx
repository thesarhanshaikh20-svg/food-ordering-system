import Swal from "sweetalert2";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import "../Styles/FoodDetails.css";

function FoodDetails() {
  const food = {
    id: 1,
    name: "Cheese Pizza",
    category: "Pizza",
    price: 299,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800",
    description:
      "Delicious cheese pizza made with fresh ingredients, extra cheese and crispy crust.",
  };

  const addToCart = () => {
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

      <div className="food-details-page">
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

              <h2 className="food-price">
                ₹{food.price}
              </h2>

              <p className="food-description">
                {food.description}
              </p>

              <button
                className="add-cart-btn"
                onClick={addToCart}
              >
                Add To Cart
              </button>
            </div>

          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default FoodDetails;