
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Navbar from "../Components/Navbar";
import AdminSidebar from "./AdminSidebar";

import "../Styles/AdminDashboard.css";

const readLocalData = (key) => {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};

function AdminDashboard() {
  const [categories, setCategories] = useState([]);
  const [foods, setFoods] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const loadDashboardData = () => {
      setCategories(readLocalData("categories"));
      setFoods(readLocalData("foods"));
      setOrders(readLocalData("orders"));
    };

    loadDashboardData();

    window.addEventListener("storage", loadDashboardData);
    window.addEventListener("adminDataUpdated", loadDashboardData);

    return () => {
      window.removeEventListener("storage", loadDashboardData);
      window.removeEventListener("adminDataUpdated", loadDashboardData);
    };
  }, []);

  const totalRevenue = orders.reduce((total, order) => {
    return total + (Number(order.total) || 0);
  }, 0);

  const recentOrders = [...orders].slice(-5).reverse();

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const getCustomerName = (order) => {
    return (
      order.customer?.name ||
      order.customer_name ||
      order.name ||
      "Guest Customer"
    );
  };

  const getOrderStatus = (status) => {
    const value = String(status || "Pending").toLowerCase();

    if (value === "delivered") return "delivered";
    if (value === "cancelled") return "cancelled";
    if (value === "processing") return "processing";
    if (value === "confirmed") return "confirmed";

    return "pending";
  };

  return (
    <>
      <Navbar />

      <div className="admin-layout">
        <AdminSidebar />

        <main className="admin-content">
          <div className="admin-dashboard-header">
            <div>
              <span className="admin-dashboard-label">
                FOODHUB ADMIN PANEL
              </span>

              <h1 className="dashboard-heading">
                Admin Dashboard
              </h1>

              <p>Welcome back! Here's your store overview.</p>
            </div>

            <div className="admin-dashboard-date">
              {new Date().toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </div>
          </div>

          {/* Statistics */}

          <div className="row admin-stats-row">
            <div className="col-xl-3 col-sm-6 mb-4">
              <div className="stat-card food-card-admin">
                <div className="stat-card-top">
                  <span className="stat-icon">🍔</span>
                  <span className="stat-label">FOOD ITEMS</span>
                </div>

                <h2>{foods.length}</h2>
                <p>Total Foods</p>
              </div>
            </div>

            <div className="col-xl-3 col-sm-6 mb-4">
              <div className="stat-card category-card-admin">
                <div className="stat-card-top">
                  <span className="stat-icon">📂</span>
                  <span className="stat-label">CATEGORIES</span>
                </div>

                <h2>{categories.length}</h2>
                <p>Total Categories</p>
              </div>
            </div>

            <div className="col-xl-3 col-sm-6 mb-4">
              <div className="stat-card order-card-admin">
                <div className="stat-card-top">
                  <span className="stat-icon">🛒</span>
                  <span className="stat-label">ORDERS</span>
                </div>

                <h2>{orders.length}</h2>
                <p>Total Orders</p>
              </div>
            </div>

            <div className="col-xl-3 col-sm-6 mb-4">
              <div className="stat-card revenue-card-admin">
                <div className="stat-card-top">
                  <span className="stat-icon">💰</span>
                  <span className="stat-label">ORDER VALUE</span>
                </div>

                <h2 className="revenue-amount">
                  {formatCurrency(totalRevenue)}
                </h2>

                <p>Total Order Value</p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}

          <section className="dashboard-box">
            <div className="dashboard-box-heading">
              <div>
                <h3>Quick Actions</h3>
                <p>Manage your FoodHub store</p>
              </div>
            </div>

            <div className="row">
              <div className="col-lg-4 col-md-6 mb-3">
                <Link
                  to="/admin/categories"
                  className="action-btn admin-action-primary"
                >
                  <span>📂</span>
                  Manage Categories
                  <span className="action-arrow">→</span>
                </Link>
              </div>

              <div className="col-lg-4 col-md-6 mb-3">
                <Link
                  to="/admin/foods"
                  className="action-btn admin-action-success"
                >
                  <span>🍔</span>
                  Manage Foods
                  <span className="action-arrow">→</span>
                </Link>
              </div>

              <div className="col-lg-4 col-md-6 mb-3">
                <Link
                  to="/admin/orders"
                  className="action-btn admin-action-warning"
                >
                  <span>🛒</span>
                  Manage Orders
                  <span className="action-arrow">→</span>
                </Link>
              </div>
            </div>
          </section>

          {/* Recent Orders */}

          <section className="dashboard-box recent-orders-box">
            <div className="dashboard-box-heading">
              <div>
                <h3>Recent Orders</h3>
                <p>Latest orders received by your store</p>
              </div>

              <Link
                to="/admin/orders"
                className="view-all-orders"
              >
                View All →
              </Link>
            </div>

            {recentOrders.length === 0 ? (
              <div className="empty-orders">
                <span>📦</span>
                <h4>No Orders Yet</h4>
                <p>New customer orders will appear here.</p>
              </div>
            ) : (
              <div className="recent-orders-list">
                {recentOrders.map((order, index) => (
                  <div
                    className="recent-order"
                    key={order.id || order.order_id || index}
                  >
                    <div className="recent-order-icon">
                      🛍️
                    </div>

                    <div className="recent-order-info">
                      <h5>{getCustomerName(order)}</h5>

                      <p>
                        Order #{order.id || order.order_id || index + 1}
                      </p>
                    </div>

                    <div className="recent-order-right">
                      <strong>
                        {formatCurrency(Number(order.total) || 0)}
                      </strong>

                      <span
                        className={`order-status status-${getOrderStatus(
                          order.status
                        )}`}
                      >
                        {order.status || "Pending"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </main>
      </div>
    </>
  );
}

export default AdminDashboard;
