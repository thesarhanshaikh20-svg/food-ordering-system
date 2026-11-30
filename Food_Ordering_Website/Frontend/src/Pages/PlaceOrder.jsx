
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Swal from "sweetalert2";
import {
  FaUser,
  FaPhone,
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaCreditCard,
  FaShoppingBag,
  FaArrowLeft,
  FaShieldAlt,
} from "react-icons/fa";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import { createOrder } from "../Services/api";

import "../Styles/PlaceOrder.css";

function PlaceOrder() {
  const navigate = useNavigate();

  const [cartItems] = useState(() => {
    try {
      const savedCart = JSON.parse(
        localStorage.getItem("cart") || "[]"
      );
      return Array.isArray(savedCart) ? savedCart : [];
    } catch {
      return [];
    }
  });

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    payment: "COD",
  });

  const totalItems = cartItems.reduce(
    (total, item) => total + (Number(item.quantity) || 1),
    0
  );

  const totalAmount = cartItems.reduce(
    (total, item) =>
      total + Number(item.price) * (Number(item.quantity) || 1),
    0
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleOrder = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      Swal.fire({
        icon: "warning",
        title: "Your Cart Is Empty",
        text: "Please add food items before placing an order.",
        confirmButtonColor: "#ff6b35",
      });
      return;
    }

    if (
      !formData.name.trim() ||
      !formData.phone.trim() ||
      !formData.address.trim()
    ) {
      Swal.fire({
        icon: "warning",
        title: "Missing Information",
        text: "Please fill in all delivery details.",
        confirmButtonColor: "#ff6b35",
      });
      return;
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Phone Number",
        text: "Please enter a valid 10-digit Indian mobile number.",
        confirmButtonColor: "#ff6b35",
      });
      return;
    }

    try {
      setLoading(true);

      const orderData = {
        customer_name: formData.name.trim(),
        phone: formData.phone.trim(),
        address: formData.address.trim(),
        total_amount: totalAmount,
        items: cartItems.map((item) => ({
          food: item.id,
          quantity: Number(item.quantity) || 1,
          price: Number(item.price),
          subtotal:
            Number(item.price) * (Number(item.quantity) || 1),
        })),
      };

      await createOrder(orderData);

      localStorage.removeItem("cart");

      window.dispatchEvent(new Event("cartUpdated"));

      await Swal.fire({
        icon: "success",
        title: "Order Placed Successfully!",
        html: `
          <p>Thank you, <strong>${formData.name.replace(/[&<>"']/g, "")}</strong>!</p>
          <p>Your order has been submitted successfully.</p>
          <h3 style="color:#ff6b35;">₹${totalAmount}</h3>
        `,
        confirmButtonText: "View My Orders",
        confirmButtonColor: "#ff6b35",
      });

      navigate("/my-orders");
    } catch (error) {
      console.error("Order error:", error);

      Swal.fire({
        icon: "error",
        title: "Failed To Place Order",
        text:
          error.response?.data?.detail ||
          "Something went wrong. Please try again.",
        confirmButtonColor: "#ff6b35",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <section className="place-order-page">
        <div className="container">

          <div className="order-page-header">
            <span className="badge bg-warning text-dark mb-3">
              <FaShoppingBag className="me-2" />
              CHECKOUT
            </span>

            <h1 className="order-title">
              Complete Your Order
            </h1>

            <p>
              Just a few details and your delicious food will be on its way!
            </p>
          </div>

          {cartItems.length === 0 ? (
            <div className="order-card text-center py-5">
              <FaShoppingBag
                size={55}
                color="#ff6b35"
                className="mb-3"
              />

              <h3>Your Cart Is Empty</h3>

              <p className="text-muted">
                Add some delicious food before checking out.
              </p>

              <Link to="/menu" className="confirm-btn">
                Browse Menu
              </Link>
            </div>
          ) : (
            <div className="row">

              <div className="col-lg-7 mb-4">

                <div className="order-card">

                  <h4 className="mb-4">
                    <FaMapMarkerAlt className="me-2 text-warning" />
                    Delivery Information
                  </h4>

                  <form onSubmit={handleOrder}>

                    <div className="mb-3">
                      <label className="form-label">
                        <FaUser className="me-2 text-secondary" />
                        Full Name
                      </label>

                      <input
                        type="text"
                        className="form-control"
                        name="name"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">
                        <FaPhone className="me-2 text-secondary" />
                        Phone Number
                      </label>

                      <input
                        type="tel"
                        className="form-control"
                        name="phone"
                        placeholder="Enter 10-digit mobile number"
                        value={formData.phone}
                        onChange={handleChange}
                        maxLength={10}
                        inputMode="numeric"
                        required
                      />
                    </div>

                    <div className="mb-4">
                      <label className="form-label">
                        <FaMapMarkerAlt className="me-2 text-secondary" />
                        Complete Delivery Address
                      </label>

                      <textarea
                        rows="4"
                        className="form-control"
                        name="address"
                        placeholder="House number, street, area, city, state and pincode"
                        value={formData.address}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <h5 className="mb-3">
                      Payment Method
                    </h5>

                    <div className="payment-option mb-4">

                      <label className="payment-choice">
                        <input
                          type="radio"
                          name="payment"
                          value="COD"
                          checked={formData.payment === "COD"}
                          onChange={handleChange}
                        />

                        <span>
                          <FaMoneyBillWave className="me-2 text-success" />
                          Cash on Delivery
                        </span>
                      </label>

                      <label className="payment-choice">
                        <input
                          type="radio"
                          name="payment"
                          value="Online"
                          checked={formData.payment === "Online"}
                          onChange={handleChange}
                        />

                        <span>
                          <FaCreditCard className="me-2 text-primary" />
                          Online Payment
                        </span>
                      </label>

                    </div>

                    {formData.payment === "Online" && (
                      <div className="alert alert-info">
                        Online payment gateway integration is not active yet.
                        Please select Cash on Delivery to place your order.
                      </div>
                    )}

                    <button
                      type="submit"
                      className="confirm-btn"
                      disabled={loading || formData.payment === "Online"}
                    >
                      {loading
                        ? "Placing Your Order..."
                        : "Confirm Order"}
                    </button>

                  </form>

                </div>

              </div>

              <div className="col-lg-5">

                <div className="order-card order-summary-card">

                  <h4 className="mb-4">
                    <FaShoppingBag className="me-2 text-warning" />
                    Order Summary
                  </h4>

                  <div className="order-items-list">

                    {cartItems.map((item, index) => (
                      <div
                        className="summary-item"
                        key={`${item.id}-${index}`}
                      >
                        <div>
                          <strong>{item.name}</strong>
                          <small className="d-block text-muted">
                            Quantity: {item.quantity || 1}
                          </small>
                        </div>

                        <strong>
                          ₹{Number(item.price) * (Number(item.quantity) || 1)}
                        </strong>
                      </div>
                    ))}

                  </div>

                  <hr />

                  <div className="summary-item">
                    <span>Total Items</span>
                    <strong>{totalItems}</strong>
                  </div>

                  <div className="summary-item">
                    <span>Subtotal</span>
                    <strong>₹{totalAmount}</strong>
                  </div>

                  <div className="summary-item">
                    <span>Delivery Charges</span>
                    <strong className="text-success">Free</strong>
                  </div>

                  <hr />

                  <div className="summary-item final-total">
                    <h5>Total Amount</h5>
                    <h4>₹{totalAmount}</h4>
                  </div>

                  <div className="secure-checkout">
                    <FaShieldAlt className="me-2 text-success" />
                    Your order details are handled securely.
                  </div>

                  <Link
                    to="/cart"
                    className="back-cart-link"
                  >
                    <FaArrowLeft className="me-2" />
                    Back to Cart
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

export default PlaceOrder;
