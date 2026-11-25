import { useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

function Cart() {
  const [cartItems, setCartItems] = useState(
    JSON.parse(localStorage.getItem("cart")) || [],
  );

  const updateCart = (updatedCart) => {
    setCartItems(updatedCart);

    localStorage.setItem("cart", JSON.stringify(updatedCart));

    window.dispatchEvent(new Event("cartUpdated"));
  };

  const increaseQty = (index) => {
    const updatedCart = [...cartItems];

    updatedCart[index].quantity = (updatedCart[index].quantity || 1) + 1;

    updateCart(updatedCart);
  };

  const decreaseQty = (index) => {
    const updatedCart = [...cartItems];

    if ((updatedCart[index].quantity || 1) > 1) {
      updatedCart[index].quantity -= 1;

      updateCart(updatedCart);
    }
  };

  const removeItem = (index) => {
    Swal.fire({
      title: "Remove Item?",
      text: "Do you want to remove this item?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Yes, Remove",
    }).then((result) => {
      if (result.isConfirmed) {
        const updatedCart = [...cartItems];

        updatedCart.splice(index, 1);

        updateCart(updatedCart);

        Swal.fire({
          icon: "success",
          title: "Removed",
          text: "Item removed successfully",
        });
      }
    });
  };

  const clearCart = () => {
    Swal.fire({
      title: "Clear Cart?",
      text: "All items will be removed",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      confirmButtonText: "Yes, Clear",
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("cart");

        setCartItems([]);

        window.dispatchEvent(new Event("cartUpdated"));

        Swal.fire({
          icon: "success",
          title: "Cart Cleared",
        });
      }
    });
  };

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * (item.quantity || 1),
    0,
  );

  return (
    <>
      <Navbar />

      <div className="container my-5">
        <h1 className="text-center mb-4">Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className="alert alert-warning text-center">Cart is Empty</div>
        ) : (
          <>
            <div className="table-responsive">
              <table className="table table-bordered table-striped">
                <thead className="table-dark">
                  <tr>
                    <th>#</th>
                    <th>Food</th>
                    <th>Category</th>
                    <th>Quantity</th>
                    <th>Subtotal</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {cartItems.map((item, index) => (
                    <tr key={index}>
                      <td>{index + 1}</td>

                      <td>{item.name}</td>

                      <td>{item.category}</td>

                      <td>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => decreaseQty(index)}
                        >
                          -
                        </button>

                        <span className="mx-3 fw-bold">
                          {item.quantity || 1}
                        </span>

                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => increaseQty(index)}
                        >
                          +
                        </button>
                      </td>

                      <td>₹{item.price * (item.quantity || 1)}</td>

                      <td>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => removeItem(index)}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="d-flex justify-content-between align-items-center mt-4 flex-wrap">
              <h3 className="text-success">Total : ₹{totalAmount}</h3>

              <div>
                <button className="btn btn-secondary me-2" onClick={clearCart}>
                  Clear Cart
                </button>

                <Link to="/place-order" className="btn btn-success">
                  Place Order
                </Link>
              </div>
            </div>
          </>
        )}
      </div>

      <Footer />
    </>
  );
}

export default Cart;
