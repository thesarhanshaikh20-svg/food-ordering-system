import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import "../Styles/MyOrders.css";

function MyOrders() {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  const getStatusClass = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-success";

      case "Cancelled":
        return "bg-danger";

      case "Preparing":
        return "bg-info";

      case "Out For Delivery":
        return "bg-primary";

      default:
        return "bg-warning text-dark";
    }
  };

  return (
    <>
      <Navbar />

      <div className="orders-page">
        <div className="container">

          <h1 className="orders-title">
            📦 My Orders
          </h1>

          <p className="orders-count">
            Total Orders : {orders.length}
          </p>

          {orders.length === 0 ? (
            <div className="empty-order">
              No Orders Found
            </div>
          ) : (
            orders.map((order, index) => (
              <div
                className="order-card"
                key={index}
              >
                <div className="order-header">
                  <h4>Order #{index + 1}</h4>

                  <span
                    className={`badge ${getStatusClass(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>
                </div>

                <div className="row">

                  <div className="col-md-6">
                    <p>
                      <strong>Date:</strong>{" "}
                      {order.date}
                    </p>

                    <p>
                      <strong>Name:</strong>{" "}
                      {order.customer?.name}
                    </p>

                    <p>
                      <strong>Phone:</strong>{" "}
                      {order.customer?.phone}
                    </p>

                    <p>
                      <strong>Address:</strong>{" "}
                      {order.customer?.address}
                    </p>
                  </div>

                  <div className="col-md-6">
                    <h5 className="total-amount">
                      ₹{order.total}
                    </h5>
                  </div>

                </div>

                <hr />

                <h5>Ordered Items</h5>

                <ul className="list-group">
                  {order.items?.map(
                    (item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className="list-group-item d-flex justify-content-between"
                      >
                        <span>{item.name}</span>

                        <span>
                          Qty : {item.quantity || 1}
                        </span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            ))
          )}

        </div>
      </div>

      <Footer />
    </>
  );
}

export default MyOrders;