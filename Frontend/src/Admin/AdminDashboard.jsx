
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Navbar from "../Components/Navbar";
import AdminSidebar from "./AdminSidebar";

import {
  getFoods,
  getCategories,
  getOrders,
  getAdminUserCount,
} from "../Services/api";

import "../Styles/AdminDashboard.css";

const normalizeData = (response) => {
  if (Array.isArray(response)) {
    return response;
  }

  if (Array.isArray(response?.results)) {
    return response.results;
  }

  if (Array.isArray(response?.data)) {
    return response.data;
  }

  return [];
};

function AdminDashboard() {
  const [categories, setCategories] = useState([]);
  const [foods, setFoods] = useState([]);
  const [orders, setOrders] = useState([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboardData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const results = await Promise.allSettled([
        getFoods(),
        getCategories(),
        getOrders(),
        getAdminUserCount(),
      ]);

      const [
        foodsResult,
        categoriesResult,
        ordersResult,
        usersResult,
      ] = results;

      let hasError = false;

      if (foodsResult.status === "fulfilled") {
        setFoods(normalizeData(foodsResult.value));
      } else {
        console.error("Foods loading error:", foodsResult.reason);
        setFoods([]);
        hasError = true;
      }

      if (categoriesResult.status === "fulfilled") {
        setCategories(normalizeData(categoriesResult.value));
      } else {
        console.error(
          "Categories loading error:",
          categoriesResult.reason
        );
        setCategories([]);
        hasError = true;
      }

      if (ordersResult.status === "fulfilled") {
        setOrders(normalizeData(ordersResult.value));
      } else {
        console.error("Orders loading error:", ordersResult.reason);
        setOrders([]);
        hasError = true;
      }

      if (usersResult.status === "fulfilled") {
        setTotalUsers(
          Number(usersResult.value?.total_users) || 0
        );
      } else {
        console.error("Users loading error:", usersResult.reason);
        setTotalUsers(0);
        hasError = true;
      }

      if (hasError) {
        setError(
          "Some dashboard information could not be loaded. Please refresh."
        );
      }
    } catch (err) {
      console.error("Dashboard loading error:", err);

      setError(
        "Unable to load dashboard information. Please check the backend server."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboardData();

    window.addEventListener(
      "adminDataUpdated",
      loadDashboardData
    );

    window.addEventListener(
      "storage",
      loadDashboardData
    );

    return () => {
      window.removeEventListener(
        "adminDataUpdated",
        loadDashboardData
      );

      window.removeEventListener(
        "storage",
        loadDashboardData
      );
    };
  }, [loadDashboardData]);

  const totalRevenue = orders
    .filter((order) => order.status !== "Cancelled")
    .reduce((total, order) => {
      return total + (Number(order.total_amount) || 0);
    }, 0);

  const recentOrders = [...orders]
    .sort((a, b) => {
      return (
        new Date(b.created_at || 0) -
        new Date(a.created_at || 0)
      );
    })
    .slice(0, 5);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const getCustomerName = (order) => {
    if (order.account_deleted) {
      return "Account Deleted";
    }

    return (
      order.customer_name ||
      order.customer?.name ||
      order.name ||
      "Guest Customer"
    );
  };

  const getOrderStatus = (status) => {
    const value = String(status || "Pending").toLowerCase();

    if (value === "delivered") return "delivered";
    if (value === "cancelled") return "cancelled";
    if (value === "preparing") return "processing";
    if (value === "confirmed") return "confirmed";
    if (value === "out for delivery") return "processing";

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

              <p>
                Welcome back! Here's your store overview.
              </p>
            </div>

            <div className="d-flex align-items-center gap-3 flex-wrap">
              <div className="admin-dashboard-date">
                {new Date().toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </div>

              <button
                type="button"
                className="btn btn-dark"
                onClick={loadDashboardData}
                disabled={loading}
              >
                {loading ? "Loading..." : "↻ Refresh"}
              </button>
            </div>
          </div>

          {error && (
            <div className="alert alert-warning" role="alert">
              {error}
            </div>
          )}

          {/* Statistics */}

          <div className="row admin-stats-row">
            <div className="col-xl-3 col-sm-6 mb-4">
              <div className="stat-card food-card-admin">
                <div className="stat-card-top">
                  <span className="stat-icon">🍔</span>
                  <span className="stat-label">FOOD ITEMS</span>
                </div>

                <h2>{loading ? "..." : foods.length}</h2>
                <p>Total Foods</p>
              </div>
            </div>

            <div className="col-xl-3 col-sm-6 mb-4">
              <div className="stat-card category-card-admin">
                <div className="stat-card-top">
                  <span className="stat-icon">📂</span>
                  <span className="stat-label">CATEGORIES</span>
                </div>

                <h2>
                  {loading ? "..." : categories.length}
                </h2>

                <p>Total Categories</p>
              </div>
            </div>

            <div className="col-xl-3 col-sm-6 mb-4">
              <div className="stat-card order-card-admin">
                <div className="stat-card-top">
                  <span className="stat-icon">🛒</span>
                  <span className="stat-label">ORDERS</span>
                </div>

                <h2>{loading ? "..." : orders.length}</h2>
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
                  {loading
                    ? "..."
                    : formatCurrency(totalRevenue)}
                </h2>

                <p>Total Order Value</p>
              </div>
            </div>

            <div className="col-xl-3 col-sm-6 mb-4">
              <div className="stat-card category-card-admin">
                <div className="stat-card-top">
                  <span className="stat-icon">👥</span>
                  <span className="stat-label">CUSTOMERS</span>
                </div>

                <h2>
                  {loading ? "..." : totalUsers}
                </h2>

                <p>Total Registered Users</p>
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

            {loading ? (
              <div className="empty-orders">
                <h4>Loading Orders...</h4>
                <p>Please wait.</p>
              </div>
            ) : recentOrders.length === 0 ? (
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
                        Order #
                        {order.id || order.order_id || index + 1}
                      </p>
                    </div>

                    <div className="recent-order-right">
                      <strong>
                        {formatCurrency(
                          Number(order.total_amount) || 0
                        )}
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
