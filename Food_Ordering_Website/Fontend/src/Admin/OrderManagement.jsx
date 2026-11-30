import { useState, useEffect } from "react";
import Swal from "sweetalert2";

import Navbar from "../Components/Navbar";
import AdminSidebar from "./AdminSidebar";

import {
  getOrders,
  updateOrder,
  deleteOrder,
} from "../Services/api";

import "../Styles/OrderManagement.css";

function OrderManagement() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");

  const loadOrders = async () => {
    try {
      const response =
        await getOrders();

      setOrders(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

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

  const handleStatusUpdate =
    async (order, status) => {
      try {
        await updateOrder(
          order.id,
          {
            ...order,
            status,
          }
        );

        Swal.fire({
          icon: "success",
          title:
            "Order Updated",
          timer: 1200,
          showConfirmButton: false,
        });

        loadOrders();
      } catch (error) {
        console.error(error);
      }
    };

  const handleDelete =
    async (id) => {
      const result =
        await Swal.fire({
          title:
            "Delete Order?",
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor:
            "#dc3545",
        });

      if (
        result.isConfirmed
      ) {
        try {
          await deleteOrder(id);

          Swal.fire({
            icon: "success",
            title:
              "Order Deleted",
          });

          loadOrders();
        } catch (error) {
          console.error(error);
        }
      }
    };

  const filteredOrders =
    orders.filter((order) =>
      order.customer_name
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        )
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

          <div className="order-stats-card">

            <h2>
              {orders.length}
            </h2>

            <p>
              Total Orders
            </p>

          </div>

          <div className="search-box-card">

            <input
              type="text"
              className="form-control"
              placeholder="🔍 Search Customer..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
            />

          </div>

          {filteredOrders.length ===
          0 ? (
            <div className="empty-orders">
              No Orders Found
            </div>
          ) : (
            filteredOrders.map(
              (order) => (
                <div
                  key={
                    order.id
                  }
                  className="order-card"
                >
                  <div className="order-header">

                    <h4>
                      Order #
                      {order.id}
                    </h4>

                    <span
                      className={`badge bg-${getStatusClass(
                        order.status
                      )}`}
                    >
                      {
                        order.status
                      }
                    </span>

                  </div>

                  <div className="row mt-3">

                    <div className="col-md-6">

                      <h6>
                        👤 Customer
                      </h6>

                      <p>
                        <strong>
                          Name:
                        </strong>{" "}
                        {
                          order.customer_name
                        }
                      </p>

                      <p>
                        <strong>
                          Phone:
                        </strong>{" "}
                        {
                          order.phone
                        }
                      </p>

                      <p>
                        <strong>
                          Address:
                        </strong>{" "}
                        {
                          order.address
                        }
                      </p>

                    </div>

                    <div className="col-md-6">

                      <h6>
                        📋 Order
                        Details
                      </h6>

                      <p>
                        <strong>
                          Total:
                        </strong>{" "}
                        ₹
                        {
                          order.total_amount
                        }
                      </p>

                      <p>
                        <strong>
                          Date:
                        </strong>{" "}
                        {
                          order.order_date
                        }
                      </p>

                    </div>

                  </div>

                  <hr />

                  <h6>
                    🍔 Ordered
                    Items
                  </h6>

                  <ul className="list-group mb-3">

                    {order.items?.map(
                      (
                        item
                      ) => (
                        <li
                          key={
                            item.id
                          }
                          className="list-group-item d-flex justify-content-between"
                        >
                          <span>
                            {
                              item.food_name
                            }
                          </span>

                          <span>
                            Qty:
                            {" "}
                            {
                              item.quantity
                            }
                          </span>
                        </li>
                      )
                    )}

                  </ul>

                  <div className="row">

                    <div className="col-md-4">

                      <select
                        className="form-select"
                        value={
                          order.status
                        }
                        onChange={(
                          e
                        ) =>
                          handleStatusUpdate(
                            order,
                            e.target
                              .value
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

                    <div className="col-md-3">

                      <button
                        className="btn btn-danger w-100"
                        onClick={() =>
                          handleDelete(
                            order.id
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