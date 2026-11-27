import { useEffect, useState } from "react";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import { getOrders } from "../Services/api";

import "../Styles/MyOrders.css";

function MyOrders() {
  const [orders, setOrders] = useState([]);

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

  const getStatusClass = (
    status
  ) => {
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
            Total Orders :
            {" "}
            {orders.length}
          </p>

          {orders.length === 0 ? (
            <div className="empty-order">
              No Orders Found
            </div>
          ) : (
            orders.map((order) => (
              <div
                className="order-card"
                key={order.id}
              >
                <div className="order-header">

                  <h4>
                    Order #
                    {order.id}
                  </h4>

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
                      <strong>
                        Date:
                      </strong>{" "}
                      {
                        order.order_date
                      }
                    </p>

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

                    <h5 className="total-amount">
                      ₹
                      {
                        order.total_amount
                      }
                    </h5>

                  </div>

                </div>

                <hr />

                <h5>
                  Ordered Items
                </h5>

                <ul className="list-group">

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
                          Qty :
                          {" "}
                          {
                            item.quantity
                          }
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