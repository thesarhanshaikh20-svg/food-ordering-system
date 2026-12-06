
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import {
  FaStar,
  FaShoppingCart,
  FaShoppingBag,
  FaMinus,
  FaPlus,
  FaArrowLeft,
} from "react-icons/fa";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import API from "../Services/api";

import "../Styles/FoodDetails.css";

function FoodDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [food, setFood] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  useEffect(() => {
    let isMounted = true;

    const loadFoodDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const foodResponse = await API.get(`foods/${id}/`);
        const foodData = foodResponse.data;

        let categoryList = [];

        try {
          const categoryResponse = await API.get("categories/");
          const categoryData = categoryResponse.data;

          categoryList = Array.isArray(categoryData)
            ? categoryData
            : categoryData.results || [];
        } catch (categoryError) {
          console.error("Unable to load categories:", categoryError);
        }

        const categoryValue = foodData.category;
        const categoryId =
          typeof categoryValue === "object"
            ? categoryValue?.id
            : categoryValue;

        const categoryName =
          foodData.category_name ||
          (typeof categoryValue === "object"
            ? categoryValue?.name
            : null) ||
          categoryList.find(
            (category) =>
              String(category.id) === String(categoryId)
          )?.name ||
          "Other";

        if (isMounted) {
          setFood({
            ...foodData,
            category: categoryName,
            price: Number(foodData.price) || 0,
            rating: 4.5,
            image:
              foodData.image ||
              "https://placehold.co/800x600?text=FoodHub",
          });
        }
      } catch (error) {
        console.error("Unable to load food details:", error);

        if (isMounted) {
          setError(
            "Food item not found. It may have been removed or is unavailable."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadFoodDetails();

    return () => {
      isMounted = false;
    };
  }, [id]);

  const increaseQty = () => {
    setQuantity((previous) => previous + 1);
  };

  const decreaseQty = () => {
    setQuantity((previous) =>
      previous > 1 ? previous - 1 : 1
    );
  };

  const addToCart = () => {
    if (!food) return;

    try {
      const savedCart = JSON.parse(
        localStorage.getItem("cart") || "[]"
      );

      const cart = Array.isArray(savedCart)
        ? savedCart
        : [];

      const existingItem = cart.find(
        (item) => String(item.id) === String(food.id)
      );

      if (existingItem) {
        existingItem.quantity =
          (Number(existingItem.quantity) || 1) + quantity;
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

      window.dispatchEvent(new Event("cartUpdated"));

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

  const handleOrderNow = () => {
    if (!food) return;

    const directOrder = {
      ...food,
      quantity,
    };

    const token = sessionStorage.getItem("token");

    if (token) {
      navigate("/place-order", {
        state: {
          directOrder,
        },
      });
    } else {
      navigate("/login", {
        state: {
          redirectTo: "/place-order",
          directOrder,
        },
      });
    }
  };

  const description = food
    ? descriptions[food.category] ||
      "A delicious food item prepared with fresh ingredients and amazing taste. Order now and enjoy!"
    : "";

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

          {loading ? (
            <div className="text-center py-5">
              <div
                className="spinner-border text-warning"
                role="status"
              />
              <p className="mt-3">
                Loading food details...
              </p>
            </div>
          ) : error ? (
            <div className="text-center py-5">
              <h3>Food Not Found</h3>
              <p className="text-danger">{error}</p>

              <button
                className="btn btn-warning"
                onClick={() => navigate("/menu")}
              >
                Explore Menu
              </button>
            </div>
          ) : food ? (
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

                <div className="d-flex flex-wrap gap-3">
                  <button
                    type="button"
                    className="add-cart-btn"
                    onClick={addToCart}
                  >
                    <FaShoppingCart className="me-2" />
                    Add To Cart
                  </button>

                  <button
                    type="button"
                    className="add-cart-btn"
                    onClick={handleOrderNow}
                  >
                    <FaShoppingBag className="me-2" />
                    Order Now
                  </button>
                </div>

              </div>

            </div>
          ) : null}

        </div>
      </section>

      <Footer />
    </>
  );
}

export default FoodDetails;
