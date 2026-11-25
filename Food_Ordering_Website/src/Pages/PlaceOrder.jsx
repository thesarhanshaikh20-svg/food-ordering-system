import { useState } from "react";
import Swal from "sweetalert2";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import "../Styles/PlaceOrder.css";

function PlaceOrder() {
  const cartItems = JSON.parse(localStorage.getItem("cart")) || [];

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * (item.quantity || 1),
    0
  );

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    payment: "COD",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleOrder = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      Swal.fire({
        icon: "warning",
        title: "Cart is Empty",
        text: "Please add items to cart",
      });
      return;
    }

    if (
      !formData.name ||
      !formData.phone ||
      !formData.address
    ) {
      Swal.fire({
        icon: "warning",
        title: "Fill All Fields",
      });
      return;
    }

    const order = {
      customer: formData,
      items: cartItems,
      total: totalAmount,
      status: "Pending",
      date: new Date().toLocaleString(),
    };

    const orders =
      JSON.parse(localStorage.getItem("orders")) || [];

    orders.push(order);

    localStorage.setItem(
      "orders",
      JSON.stringify(orders)
    );

    localStorage.removeItem("cart");

    Swal.fire({
      icon: "success",
      title: "Order Placed Successfully",
      text: "Thank you for ordering with us!",
      confirmButtonColor: "#ff6b35",
    });

    setFormData({
      name: "",
      phone: "",
      address: "",
      payment: "COD",
    });
  };

  return (
    <>
      <Navbar />

      <div className="place-order-page">
        <div className="container">

          <h1 className="order-title">
            🛒 Place Your Order
          </h1>

          <div className="row">

            <div className="col-lg-7 mb-4">
              <div className="order-card">

                <h4 className="mb-4">
                  Delivery Information
                </h4>

                <form onSubmit={handleOrder}>

                  <div className="mb-3">
                    <label className="form-label">
                      Full Name
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">
                      Phone Number
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">
                      Address
                    </label>

                    <textarea
                      rows="4"
                      className="form-control"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label">
                      Payment Method
                    </label>

                    <select
                      className="form-control"
                      name="payment"
                      value={formData.payment}
                      onChange={handleChange}
                    >
                      <option value="COD">
                        Cash On Delivery
                      </option>
                      <option value="UPI">
                        UPI Payment
                      </option>
                      <option value="Card">
                        Debit / Credit Card
                      </option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="confirm-btn"
                  >
                    Confirm Order
                  </button>

                </form>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="order-card">

                <h4>Order Summary</h4>

                <hr />

                {cartItems.map((item, index) => (
                  <div
                    className="summary-item"
                    key={index}
                  >
                    <span>
                      {item.name} × {item.quantity || 1}
                    </span>

                    <span>
                      ₹
                      {item.price *
                        (item.quantity || 1)}
                    </span>
                  </div>
                ))}

                <hr />

                <h3 className="total-price">
                  Total : ₹{totalAmount}
                </h3>

              </div>
            </div>

          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default PlaceOrder;