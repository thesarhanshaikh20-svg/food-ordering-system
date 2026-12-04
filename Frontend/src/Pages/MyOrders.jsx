
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaBoxOpen,
  FaSearch,
  FaShoppingBag,
  FaRedo,
  FaArrowRight,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaPhone,
} from "react-icons/fa";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import { getOrders } from "../Services/api";

import "../Styles/MyOrders.css";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const loadOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getOrders();

      // Supports both paginated and non-paginated Django responses
      const data = Array.isArray(response)
        ? response
        : Array.isArray(response?.results)
          ? response.results
          : [];

      setOrders(data);
    } catch (err) {
      console.error("Orders loading error:", err.response?.data || err);

      setOrders([]);

      if (err.response?.status === 401 || err.response?.status === 403) {
        setError("Please login again to view your orders.");
      } else {
        setError(
          "Unable to connect to the server. Please check your backend connection and try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const getStatusClass = (status) => {
    switch ((status || "").toLowerCase()) {
      case "delivered":
        return "status-delivered";

      case "cancelled":
        return "status-cancelled";

      case "preparing":
        return "status-preparing";

      case "out for delivery":
        return "status-out";

      case "confirmed":
        return "status-preparing";

      default:
        return "status-pending";
    }
  };

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const searchText = search.trim().toLowerCase();

      const matchesSearch =
        String(order.id).includes(searchText) ||
        (order.customer_name || "").toLowerCase().includes(searchText);

      const matchesStatus =
        selectedStatus === "All" ||
        (order.status || "Pending").toLowerCase() ===
          selectedStatus.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, selectedStatus]);

  const totalAmount = orders.reduce(
    (total, order) => total + Number(order.total_amount || 0),
    0
  );

  const deliveredOrders = orders.filter(
    (order) => (order.status || "").toLowerCase() === "delivered"
  ).length;

  const formatDate = (date) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Not available";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <>
      <Navbar />

      <section className="orders-page">
        <div className="container">
          <div className="orders-page-header">
            <span className="badge bg-warning text-dark mb-3">
              <FaShoppingBag className="me-2" />
              ORDER HISTORY
            </span>

            <h1 className="orders-title">My Orders</h1>

            <p>
              Track your orders and view your previous purchases.
            </p>
          </div>

          <div className="row g-3 mb-4">
            <div className="col-md-4">
              <div className="order-stat-card">
                <div className="order-stat-icon">
                  <FaBoxOpen />
                </div>

                <div>
                  <span>Total Orders</span>
                  <h3>{orders.length}</h3>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="order-stat-card">
                <div className="order-stat-icon">
                  <FaShoppingBag />
                </div>

                <div>
                  <span>Total Spending</span>
                  <h3>₹{totalAmount.toFixed(2)}</h3>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="order-stat-card">
                <div className="order-stat-icon">
                  <FaRedo />
                </div>

                <div>
                  <span>Delivered Orders</span>
                  <h3>{deliveredOrders}</h3>
                </div>
              </div>
            </div>
          </div>

          <div className="orders-toolbar">
            <div className="orders-search">
              <FaSearch />

              <input
                type="text"
                placeholder="Search by order ID or customer name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              className="orders-filter"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              <option value="All">All Orders</option>
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Preparing">Preparing</option>
              <option value="Out for Delivery">Out for Delivery</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>

            <button
              type="button"
              className="orders-refresh-btn"
              onClick={loadOrders}
              disabled={loading}
            >
              <FaRedo className={loading ? "fa-spin" : ""} />
              Refresh
            </button>
          </div>

          {loading ? (
            <div className="orders-loading">
              <div className="spinner-border text-warning" />
              <p>Loading your orders...</p>
            </div>
          ) : error ? (
            <div className="orders-error">
              <FaBoxOpen />

              <h4>Orders Are Not Available</h4>

              <p>{error}</p>

              <button
                type="button"
                className="orders-retry-btn"
                onClick={loadOrders}
              >
                <FaRedo className="me-2" />
                Try Again
              </button>
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="empty-order">
              <div className="empty-order-icon">
                <FaBoxOpen />
              </div>

              <h3>
                {orders.length === 0
                  ? "No Orders Found"
                  : "No Matching Orders"}
              </h3>

              <p>
                {orders.length === 0
                  ? "You haven't placed any orders yet. Explore our menu and order your favourite food."
                  : "Try changing your search or status filter."}
              </p>

              {orders.length === 0 ? (
                <Link to="/menu" className="orders-browse-btn">
                  Explore Menu
                  <FaArrowRight className="ms-2" />
                </Link>
              ) : (
                <button
                  type="button"
                  className="orders-browse-btn"
                  onClick={() => {
                    setSearch("");
                    setSelectedStatus("All");
                  }}
                >
                  Clear Filters
                </button>
              )}
            </div>
          ) : (
            <div className="orders-list">
              {filteredOrders.map((order) => (
                <div className="order-card" key={order.id}>
                  <div className="order-header">
                    <div>
                      <span className="order-id-label">ORDER ID</span>
                      <h4>#{order.id}</h4>
                    </div>

                    <span
                      className={`order-status ${getStatusClass(
                        order.status
                      )}`}
                    >
                      {order.status || "Pending"}
                    </span>
                  </div>

                  <div className="order-details-grid">
                    <div className="order-detail">
                      <FaCalendarAlt />

                      <div>
                        <small>Order Date</small>
                        <p>{formatDate(order.created_at)}</p>
                      </div>
                    </div>

                    <div className="order-detail">
                      <FaPhone />

                      <div>
                        <small>Phone Number</small>
                        <p>{order.customer_phone || "Not available"}</p>
                      </div>
                    </div>

                    <div className="order-detail">
                      <FaMapMarkerAlt />

                      <div>
                        <small>Delivery Address</small>
                        <p>
                          {order.delivery_address || "Not available"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <hr />

                  <h5 className="ordered-items-title">
                    Ordered Items
                  </h5>

                  <div className="ordered-items-list">
                    {order.items?.length > 0 ? (
                      order.items.map((item) => (
                        <div className="ordered-item" key={item.id}>
                          <span>
                            {item.food_name || "Food Item"}
                          </span>

                          <span>
                            Qty: {item.quantity}
                          </span>

                          <strong>
                            ₹{Number(item.subtotal || 0).toFixed(2)}
                          </strong>
                        </div>
                      ))
                    ) : (
                      <p className="text-muted">
                        No item details available for this order.
                      </p>
                    )}
                  </div>

                  <div className="order-footer">
                    <span>Total Amount</span>

                    <h4>
                      ₹{Number(order.total_amount || 0).toFixed(2)}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default MyOrders;
