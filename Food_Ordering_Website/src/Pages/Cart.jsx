import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import "../Styles/Cart.css";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const savedCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    const mergedCart = [];

    savedCart.forEach((item) => {
      const existingItem = mergedCart.find(
        (product) => product.id === item.id
      );

      if (existingItem) {
        existingItem.quantity +=
          item.quantity || 1;
      } else {
        mergedCart.push({
          ...item,
          quantity:
            item.quantity || 1,
        });
      }
    });

    localStorage.setItem(
      "cart",
      JSON.stringify(mergedCart)
    );

    setCartItems(mergedCart);
  }, []);

  const updateCart = (updatedCart) => {
    setCartItems(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );

    window.dispatchEvent(
      new Event("cartUpdated")
    );
  };

  const increaseQty = (index) => {
    const updatedCart = [...cartItems];

    updatedCart[index].quantity += 1;

    updateCart(updatedCart);
  };

  const decreaseQty = (index) => {
    const updatedCart = [...cartItems];

    if (updatedCart[index].quantity > 1) {
      updatedCart[index].quantity -= 1;

      updateCart(updatedCart);
    }
  };

  const removeItem = (index) => {
    Swal.fire({
      title: "Remove Item?",
      text: "This item will be removed.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      confirmButtonText: "Remove",
    }).then((result) => {
      if (result.isConfirmed) {
        const updatedCart = [...cartItems];

        updatedCart.splice(index, 1);

        updateCart(updatedCart);

        Swal.fire({
          icon: "success",
          title: "Item Removed",
        });
      }
    });
  };

  const clearCart = () => {
    Swal.fire({
      title: "Clear Cart?",
      text: "All products will be removed.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      confirmButtonText: "Clear",
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("cart");

        setCartItems([]);

        window.dispatchEvent(
          new Event("cartUpdated")
        );

        Swal.fire({
          icon: "success",
          title: "Cart Cleared",
        });
      }
    });
  };

  const totalAmount = cartItems.reduce(
    (total, item) =>
      total +
      item.price * item.quantity,
    0
  );

  return (
    <>
      <Navbar />

      <section className="cart-page">
        <div className="container">

          <div className="cart-header">
            <h1>Shopping Cart</h1>
            <p>
              Review your selected items
            </p>
          </div>

          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <h3>
                🛒 Your Cart Is Empty
              </h3>

              <p>
                Add some delicious food
                to get started.
              </p>

              <Link
                to="/menu"
                className="browse-btn"
              >
                Browse Menu
              </Link>
            </div>
          ) : (
            <div className="row">

              <div className="col-lg-8">

                {cartItems.map(
                  (item, index) => (
                    <div
                      key={index}
                      className="cart-card"
                    >
                      <img
                        src={
                          item.image ||
                          "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"
                        }
                        alt={item.name}
                        className="cart-image"
                      />

                      <div className="cart-info">

                        <span className="cart-category">
                          {item.category}
                        </span>

                        <h4>
                          {item.name}
                        </h4>

                        <h5>
                          ₹{item.price}
                        </h5>

                        <div className="qty-controls">

                          <button
                            onClick={() =>
                              decreaseQty(
                                index
                              )
                            }
                          >
                            -
                          </button>

                          <span>
                            {
                              item.quantity
                            }
                          </span>

                          <button
                            onClick={() =>
                              increaseQty(
                                index
                              )
                            }
                          >
                            +
                          </button>

                        </div>

                      </div>

                      <div className="cart-right">

                        <h4>
                          ₹
                          {item.price *
                            item.quantity}
                        </h4>

                        <button
                          className="remove-btn"
                          onClick={() =>
                            removeItem(
                              index
                            )
                          }
                        >
                          Remove
                        </button>

                      </div>

                    </div>
                  )
                )}

              </div>

              <div className="col-lg-4">

                <div className="summary-card">

                  <h3>
                    Order Summary
                  </h3>

                  <div className="summary-row">
                    <span>
                      Total Items
                    </span>

                    <strong>
                      {
                        cartItems.length
                      }
                    </strong>
                  </div>

                  <div className="summary-row">
                    <span>
                      Total Amount
                    </span>

                    <strong>
                      ₹
                      {
                        totalAmount
                      }
                    </strong>
                  </div>

                  <button
                    className="clear-btn"
                    onClick={clearCart}
                  >
                    Clear Cart
                  </button>

                  <Link
                    to="/place-order"
                    className="checkout-btn"
                  >
                    Place Order
                  </Link>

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