import { useState } from "react";
import Swal from "sweetalert2";

import Navbar from "../Components/Navbar";
import AdminSidebar from "./AdminSidebar";

import "../Styles/OrderManagement.css";

function OrderManagement() {
  const [search, setSearch] = useState("");

  const [orders, setOrders] = useState(
    JSON.parse(localStorage.getItem("orders")) || []
  );

  const getStatusClass = (status) => {
    switch (status) {
      case "Delivered":
        return "success";

      case "Cancelled":
        return "danger";

      case "Preparing":
        return "info";

      case "Out For Delivery":
        return "primary";

      default:
        return "warning";
    }
  };

  const updateStatus = (index, status) => {
    const updatedOrders = [...orders];

    updatedOrders[index].status = status;

    setOrders(updatedOrders);

    localStorage.setItem(
      "orders",
      JSON.stringify(updatedOrders)
    );

    Swal.fire({
      icon: "success",
      title: "Order Updated",
      timer: 1500,
      showConfirmButton: false,
    });
  };

  const deleteOrder = (index) => {
    Swal.fire({
      title: "Delete Order?",
      text: "This order will be removed permanently.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
    }).then((result) => {
      if (result.isConfirmed) {
        const updatedOrders = [...orders];

        updatedOrders.splice(index, 1);

        setOrders(updatedOrders);

        localStorage.setItem(
          "orders",
          JSON.stringify(updatedOrders)
        );

        Swal.fire({
          icon: "success",
          title: "Order Deleted",
        });
      }
    });
  };

  const filteredOrders = orders.filter(
    (order) =>
      order.customer?.name
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <div className="admin-layout">

        <AdminSidebar />

        <div className="order-content">

          <h1 className="page-title">
            🛒 Order Management
          </h1>

          {/* Statistics */}

          <div className="order-stats-card">

            <h2>
              {orders.length}
            </h2>

            <p>Total Orders</p>

          </div>

          {/* Search */}

          <div className="search-box-card">

            <input
              type="text"
              className="form-control"
              placeholder="🔍 Search Customer..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>

          {/* Orders */}

          {filteredOrders.length === 0 ? (
            <div className="empty-orders">
              No Orders Found
            </div>
          ) : (
            filteredOrders.map(
              (order, index) => (
                <div
                  className="order-card"
                  key={index}
                >
                  <div className="order-header">

                    <h4>
                      Order #{index + 1}
                    </h4>

                    <span
                      className={`badge bg-${getStatusClass(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>

                  </div>

                  <div className="row mt-3">

                    <div className="col-md-6">

                      <h6>
                        👤 Customer Details
                      </h6>

                      <p>
                        <strong>
                          Name:
                        </strong>{" "}
                        {
                          order.customer
                            ?.name
                        }
                      </p>

                      <p>
                        <strong>
                          Phone:
                        </strong>{" "}
                        {
                          order.customer
                            ?.phone
                        }
                      </p>

                      <p>
                        <strong>
                          Address:
                        </strong>{" "}
                        {
                          order.customer
                            ?.address
                        }
                      </p>

                    </div>

                    <div className="col-md-6">

                      <h6>
                        📋 Order Details
                      </h6>

                      <p>
                        <strong>
                          Date:
                        </strong>{" "}
                        {order.date}
                      </p>

                      <p>
                        <strong>
                          Total:
                        </strong>{" "}
                        ₹{order.total}
                      </p>

                    </div>

                  </div>

                  <hr />

                  <h6>
                    🍔 Ordered Items
                  </h6>

                  <ul className="list-group mb-3">

                    {order.items?.map(
                      (
                        item,
                        itemIndex
                      ) => (
                        <li
                          key={
                            itemIndex
                          }
                          className="list-group-item d-flex justify-content-between"
                        >
                          <span>
                            {
                              item.name
                            }
                          </span>

                          <span>
                            Qty :
                            {" "}
                            {item.quantity ||
                              1}
                          </span>
                        </li>
                      )
                    )}

                  </ul>

                  <div className="row">

                    <div className="col-md-4 mb-2">

                      <select
                        className="form-select"
                        value={
                          order.status
                        }
                        onChange={(e) =>
                          updateStatus(
                            index,
                            e.target.value
                          )
                        }
                      >
                        <option>
                          Pending
                        </option>

                        <option>
                          Preparing
                        </option>

                        <option>
                          Out For Delivery
                        </option>

                        <option>
                          Delivered
                        </option>

                        <option>
                          Cancelled
                        </option>

                      </select>

                    </div>

                    <div className="col-md-3 mb-2">

                      <button
                        className="btn btn-danger w-100"
                        onClick={() =>
                          deleteOrder(
                            index
                          )
                        }
                      >
                        Delete
                      </button>

                    </div>

                  </div>

                </div>
              )
            )
          )}

        </div>

      </div>
    </>
  );
}

export default OrderManagement;