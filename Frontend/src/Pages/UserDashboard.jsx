
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaBox,
  FaClock,
  FaCheckCircle,
  FaUtensils,
  FaShoppingCart,
  FaClipboardList,
  FaArrowRight,
  FaReceipt,
  FaUserCircle,
} from "react-icons/fa";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { getOrders } from "../Services/api";

import "../Styles/UserDashboard.css";

function UserDashboard() {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const savedUser = JSON.parse(
        sessionStorage.getItem("user") || "null"
      );

      setUser(savedUser);
    } catch (error) {
      console.error("Unable to load user:", error);
    }

    const fetchMyOrders = async () => {
      try {
        const response = await getOrders();

        const orderList = Array.isArray(response)
          ? response
          : Array.isArray(response?.results)
          ? response.results
          : [];

        setOrders(orderList);
      } catch (error) {
        console.error("Unable to load your orders:", error);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMyOrders();
  }, []);

  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (order) =>
      String(order.status || "").toLowerCase() === "pending"
  ).length;

  const deliveredOrders = orders.filter(
    (order) =>
      String(order.status || "").toLowerCase() === "delivered"
  ).length;

  const recentOrders = [...orders]
    .sort(
      (a, b) =>
        new Date(b.created_at || b.order_date || b.date).getTime() -
        new Date(a.created_at || a.order_date || a.date).getTime()
    )
    .slice(0, 5);

  const getStatusClass = (status) => {
    const value = String(status || "Pending").toLowerCase();

    if (value === "delivered") return "user-status-delivered";
    if (value === "cancelled") return "user-status-cancelled";

    if (
      value === "confirmed" ||
      value === "preparing" ||
      value === "out for delivery"
    ) {
      return "user-status-processing";
    }

    return "user-status-pending";
  };

  const formatDate = (date) => {
    if (!date) return "N/A";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "N/A";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatAmount = (amount) => {
    return Number(amount || 0).toLocaleString("en-IN");
  };

  return (
    <>
      <Navbar />

      <section className="user-dashboard-page">
        <div className="container">

          {/* Welcome Section */}
          <div className="user-dashboard-welcome">
            <div className="user-welcome-content">
              <span className="user-dashboard-label">
                CUSTOMER DASHBOARD
              </span>

              <h1>
                Welcome Back, {user?.name || user?.username || "Food Lover"}!
                <span className="welcome-wave"> 👋</span>
              </h1>

              <p>
                Your favourite meals are just a few clicks away.
                Manage your orders and explore delicious food.
              </p>

              <Link to="/menu" className="welcome-order-btn">
                Order Food Now
                <FaArrowRight />
              </Link>
            </div>

            <div className="user-welcome-icon">
              <FaUtensils />
            </div>
          </div>

          {/* Statistics */}
          <div className="user-dashboard-section">
            <div className="user-section-heading">
              <div>
                <span className="user-section-label">
                  YOUR ACTIVITY
                </span>
                <h2>Order Overview</h2>
              </div>
            </div>

            <div className="row">
              <div className="col-md-4 mb-4">
                <div className="user-stat-card user-stat-total">
                  <div className="user-stat-icon">
                    <FaBox />
                  </div>

                  <div>
                    <p>Total Orders</p>
                    <h3>{loading ? "..." : totalOrders}</h3>
                    <span>All your orders</span>
                  </div>
                </div>
              </div>

              <div className="col-md-4 mb-4">
                <div className="user-stat-card user-stat-pending">
                  <div className="user-stat-icon">
                    <FaClock />
                  </div>

                  <div>
                    <p>Pending Orders</p>
                    <h3>{loading ? "..." : pendingOrders}</h3>
                    <span>Waiting for delivery</span>
                  </div>
                </div>
              </div>

              <div className="col-md-4 mb-4">
                <div className="user-stat-card user-stat-delivered">
                  <div className="user-stat-icon">
                    <FaCheckCircle />
                  </div>

                  <div>
                    <p>Delivered Orders</p>
                    <h3>{loading ? "..." : deliveredOrders}</h3>
                    <span>Successfully delivered</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="user-dashboard-section">
            <div className="user-section-heading">
              <div>
                <span className="user-section-label">
                  QUICK ACCESS
                </span>
                <h2>What Would You Like To Do?</h2>
              </div>
            </div>

            <div className="row">
              <div className="col-md-4 mb-4">
                <Link to="/menu" className="user-action-card">
                  <div className="user-action-icon action-orange">
                    <FaUtensils />
                  </div>

                  <div className="user-action-content">
                    <h4>Explore Food Menu</h4>
                    <p>Discover your favourite meals.</p>
                  </div>

                  <FaArrowRight className="user-action-arrow" />
                </Link>
              </div>

              <div className="col-md-4 mb-4">
                <Link to="/cart" className="user-action-card">
                  <div className="user-action-icon action-green">
                    <FaShoppingCart />
                  </div>

                  <div className="user-action-content">
                    <h4>View My Cart</h4>
                    <p>Check your selected food items.</p>
                  </div>

                  <FaArrowRight className="user-action-arrow" />
                </Link>
              </div>

              <div className="col-md-4 mb-4">
                <Link to="/my-orders" className="user-action-card">
                  <div className="user-action-icon action-blue">
                    <FaClipboardList />
                  </div>

                  <div className="user-action-content">
                    <h4>My Orders</h4>
                    <p>Track and manage your orders.</p>
                  </div>

                  <FaArrowRight className="user-action-arrow" />
                </Link>
              </div>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="user-recent-orders">
            <div className="user-recent-header">
              <div>
                <span className="user-section-label">
                  ORDER HISTORY
                </span>
                <h2>Recent Orders</h2>
              </div>

              <Link to="/my-orders" className="view-all-orders">
                View All
                <FaArrowRight />
              </Link>
            </div>

            {loading ? (
              <div className="user-empty-orders">
                <p>Loading your orders...</p>
              </div>
            ) : recentOrders.length === 0 ? (
              <div className="user-empty-orders">
                <div className="empty-orders-icon">
                  <FaReceipt />
                </div>

                <h3>No Orders Yet</h3>

                <p>
                  You haven't placed any orders yet.
                  Start exploring our delicious menu!
                </p>

                <Link to="/menu" className="empty-order-btn">
                  Explore Food Menu
                  <FaArrowRight />
                </Link>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table user-orders-table">
                  <thead>
                    <tr>
                      <th>ORDER ID</th>
                      <th>ORDER DATE</th>
                      <th>STATUS</th>
                      <th>TOTAL AMOUNT</th>
                    </tr>
                  </thead>

                  <tbody>
                    {recentOrders.map((order, index) => (
                      <tr key={order.id || index}>
                        <td className="user-order-id">
                          #{order.id || index + 1}
                        </td>

                        <td>
                          {formatDate(
                            order.created_at ||
                            order.order_date ||
                            order.date
                          )}
                        </td>

                        <td>
                          <span
                            className={`user-order-status ${getStatusClass(
                              order.status
                            )}`}
                          >
                            {order.status || "Pending"}
                          </span>
                        </td>

                        <td className="user-order-amount">
                          ₹
                          {formatAmount(
                            order.total_amount ?? order.total
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Account Information */}
          <div className="user-account-info">
            <div className="account-info-icon">
              <FaUserCircle />
            </div>

            <div className="account-info-content">
              <h4>Account Information</h4>
              <p>
                {user?.name || user?.username || "User"}
                {user?.email ? ` · ${user.email}` : ""}
              </p>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}

export default UserDashboard;
