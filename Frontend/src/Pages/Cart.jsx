
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import {
  FaShoppingCart,
  FaTrash,
  FaPlus,
  FaMinus,
  FaArrowLeft,
  FaArrowRight,
} from "react-icons/fa";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import "../Styles/Cart.css";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    try {
      const savedCart = JSON.parse(
        localStorage.getItem("cart") || "[]"
      );

      const mergedCart = [];

      if (Array.isArray(savedCart)) {
        savedCart.forEach((item) => {
          const existingItem = mergedCart.find(
            (product) => product.id === item.id
          );

          if (existingItem) {
            existingItem.quantity += Number(item.quantity) || 1;
          } else {
            mergedCart.push({
              ...item,
              quantity: Math.max(1, Number(item.quantity) || 1),
            });
          }
        });
      }

      localStorage.setItem("cart", JSON.stringify(mergedCart));
      setCartItems(mergedCart);
    } catch (error) {
      console.error("Cart loading error:", error);
      setCartItems([]);
    }
  }, []);

  const updateCart = (updatedCart) => {
    setCartItems(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );

    window.dispatchEvent(new Event("cartUpdated"));
  };

  const increaseQty = (index) => {
    const updatedCart = cartItems.map((item, i) =>
      i === index
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    updateCart(updatedCart);
  };

  const decreaseQty = (index) => {
    const updatedCart = cartItems.map((item, i) =>
      i === index && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );

    updateCart(updatedCart);
  };

  const removeItem = (index) => {
    Swal.fire({
      title: "Remove Item?",
      text: "This item will be removed from your cart.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Yes, Remove",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        const updatedCart = cartItems.filter(
          (_, i) => i !== index
        );

        updateCart(updatedCart);

        Swal.fire({
          icon: "success",
          title: "Item Removed",
          text: "Product removed from your cart.",
          timer: 1300,
          showConfirmButton: false,
        });
      }
    });
  };

  const clearCart = () => {
    Swal.fire({
      title: "Clear Entire Cart?",
      text: "All products will be removed from your cart.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Yes, Clear Cart",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("cart");

        setCartItems([]);

        window.dispatchEvent(new Event("cartUpdated"));

        Swal.fire({
          icon: "success",
          title: "Cart Cleared",
          timer: 1300,
          showConfirmButton: false,
        });
      }
    });
  };

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalAmount = cartItems.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  return (
    <>
      <Navbar />

      <section className="cart-page">
        <div className="container">

          <div className="cart-header">
            <span className="badge bg-warning text-dark mb-3">
              <FaShoppingCart className="me-2" />
              YOUR CART
            </span>

            <h1>Shopping Cart</h1>

            <p>Review your selected delicious food items.</p>
          </div>

          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">
                <FaShoppingCart />
              </div>

              <h3>Your Cart Is Empty</h3>

              <p>
                Looks like you haven't added anything to your cart yet.
                Explore our menu and find something delicious!
              </p>

              <Link to="/menu" className="browse-btn">
                <FaArrowLeft className="me-2" />
                Browse Menu
              </Link>
            </div>
          ) : (
            <div className="row">

              <div className="col-lg-8">

                <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
                  <h4 className="mb-0">
                    Your Items ({totalItems})
                  </h4>

                  <button
                    type="button"
                    className="clear-btn"
                    onClick={clearCart}
                  >
                    <FaTrash className="me-2" />
                    Clear Cart
                  </button>
                </div>

                {cartItems.map((item, index) => (
                  <div
                    key={`${item.id}-${index}`}
                    className="cart-card"
                  >
                    <img
                      src={
                        item.image ||
                        "https://placehold.co/600x400?text=Food+Image"
                      }
                      alt={item.name}
                      className="cart-image"
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://placehold.co/600x400?text=Food+Image";
                      }}
                    />

                    <div className="cart-info">

                      <span className="cart-category">
                        {item.category}
                      </span>

                      <h4>{item.name}</h4>

                      <h5>₹{item.price}</h5>

                      <div className="qty-controls">

                        <button
                          type="button"
                          onClick={() => decreaseQty(index)}
                          disabled={item.quantity === 1}
                          aria-label="Decrease quantity"
                        >
                          <FaMinus />
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          type="button"
                          onClick={() => increaseQty(index)}
                          aria-label="Increase quantity"
                        >
                          <FaPlus />
                        </button>

                      </div>

                    </div>

                    <div className="cart-right">

                      <h4>
                        ₹{Number(item.price) * item.quantity}
                      </h4>

                      <button
                        type="button"
                        className="remove-btn"
                        onClick={() => removeItem(index)}
                      >
                        <FaTrash className="me-1" />
                        Remove
                      </button>

                    </div>
                  </div>
                ))}

                <Link to="/menu" className="continue-shopping">
                  <FaArrowLeft className="me-2" />
                  Continue Shopping
                </Link>

              </div>

              <div className="col-lg-4">

                <div className="summary-card">

                  <h3>Order Summary</h3>

                  <div className="summary-row">
                    <span>Total Items</span>
                    <strong>{totalItems}</strong>
                  </div>

                  <div className="summary-row">
                    <span>Subtotal</span>
                    <strong>₹{totalAmount}</strong>
                  </div>

                  <div className="summary-row">
                    <span>Delivery Charges</span>
                    <strong className="text-success">Free</strong>
                  </div>

                  <hr />

                  <div className="summary-row total-row">
                    <span>Total Amount</span>
                    <strong>₹{totalAmount}</strong>
                  </div>

                  <Link
                    to="/place-order"
                    className="checkout-btn"
                  >
                    Proceed to Checkout
                    <FaArrowRight className="ms-2" />
                  </Link>

                  <p className="text-center text-muted mt-3 mb-0 small">
                    Thank you for choosing us!
                  </p>

                </div>

              </div>

            </div>
          )}

        </div>
      </section>

      <Footer />
    </>
  );
}

export default Cart;
