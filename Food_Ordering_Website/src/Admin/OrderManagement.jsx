import { useState } from "react";
import Swal from "sweetalert2";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import AdminSidebar from "./AdminSidebar";

function OrderManagement() {
  const [orders, setOrders] = useState(
    JSON.parse(localStorage.getItem("orders")) || []
  );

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
        return "bg-warning";
    }
  };

  const updateStatus = (index, status) => {
    const updatedOrders = [...orders];

    updatedOrders[index].status = status;

    setOrders(updatedOrders);

    localStorage.setItem("orders", JSON.stringify(updatedOrders));

    Swal.fire({
      icon: "success",
      title: "Order Status Updated",
      timer: 1500,
      showConfirmButton: false,
    });
  };

  const deleteOrder = (index) => {
    Swal.fire({
      title: "Delete Order?",
      text: "This order will be permanently deleted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        const updatedOrders = [...orders];

        updatedOrders.splice(index, 1);

        setOrders(updatedOrders);

        localStorage.setItem("orders", JSON.stringify(updatedOrders));

        Swal.fire({
          icon: "success",
          title: "Order Deleted",
          timer: 1500,
          showConfirmButton: false,
        });
      }
    });
  };

  return (
    <>
      <Navbar />

      <div className="d-flex">
        <AdminSidebar />

        <div className="container-fluid p-4">
          <h1 className="fw-bold mb-4">
            🛒 Order Management
          </h1>

          <h5 className="text-muted mb-4">
            Total Orders: {orders.length}
          </h5>

          {orders.length === 0 ? (
            <div className="alert alert-warning">
              No Orders Found
            </div>
          ) : (
            orders.map((order, index) => (
              <div className="card shadow border-0 mb-4" key={index}>
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center flex-wrap">
                    <h4>Order #{index + 1}</h4>

                    <span
                      className={`badge ${getStatusClass(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>
                  </div>

                  <hr />

                  <div className="row">
                    <div className="col-md-6">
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
                      <p>
                        <strong>Date:</strong>{" "}
                        {order.date}
                      </p>

                      <p>
                        <strong>Total:</strong> ₹
                        {order.total}
                      </p>
                    </div>
                  </div>

                  <hr />

                  <h5 className="mb-3">
                    🍔 Ordered Items
                  </h5>

                  <ul className="list-group mb-3">
                    {order.items?.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className="list-group-item d-flex justify-content-between"
                      >
                        <span>{item.name}</span>

                        <span>
                          Qty: {item.quantity || 1}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="row">
                    <div className="col-md-4 mb-2">
                      <select
                        className="form-select"
                        value={order.status}
                        onChange={(e) =>
                          updateStatus(
                            index,
                            e.target.value
                          )
                        }
                      >
                        <option>Pending</option>
                        <option>Preparing</option>
                        <option>Out For Delivery</option>
                        <option>Delivered</option>
                        <option>Cancelled</option>
                      </select>
                    </div>

                    <div className="col-md-3 mb-2">
                      <button
                        className="btn btn-danger w-100"
                        onClick={() =>
                          deleteOrder(index)
                        }
                      >
                        Delete Order
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default OrderManagement;