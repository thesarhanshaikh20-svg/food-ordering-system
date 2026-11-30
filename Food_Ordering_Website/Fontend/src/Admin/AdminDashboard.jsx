import { Link } from "react-router-dom";

import Navbar from "../Components/Navbar";
import AdminSidebar from "./AdminSidebar";

import "../Styles/AdminDashboard.css";

function AdminDashboard() {
  const categories =
    JSON.parse(localStorage.getItem("categories")) || [];

  const foods =
    JSON.parse(localStorage.getItem("foods")) || [];

  const orders =
    JSON.parse(localStorage.getItem("orders")) || [];

  const totalRevenue = orders.reduce(
    (total, order) => total + (order.total || 0),
    0
  );

  return (
    <>
      <Navbar />

      <div className="admin-layout">
        <AdminSidebar />

        <div className="admin-content">
          <h1 className="dashboard-heading">
            📊 Admin Dashboard
          </h1>

          {/* Stats Cards */}

          <div className="row">

            <div className="col-lg-3 col-md-6 mb-4">
              <div className="stat-card food-card-admin">
                <div className="stat-icon">🍔</div>
                <h2>{foods.length}</h2>
                <p>Total Foods</p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 mb-4">
              <div className="stat-card category-card-admin">
                <div className="stat-icon">📂</div>
                <h2>{categories.length}</h2>
                <p>Total Categories</p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 mb-4">
              <div className="stat-card order-card-admin">
                <div className="stat-icon">🛒</div>
                <h2>{orders.length}</h2>
                <p>Total Orders</p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 mb-4">
              <div className="stat-card revenue-card-admin">
                <div className="stat-icon">💰</div>
                <h2>₹{totalRevenue}</h2>
                <p>Total Revenue</p>
              </div>
            </div>

          </div>

          {/* Quick Actions */}

          <div className="dashboard-box">
            <h3>Quick Actions</h3>

            <div className="row">

              <div className="col-md-4 mb-3">
                <Link
                  to="/admin/categories"
                  className="action-btn btn-primary"
                >
                  Manage Categories
                </Link>
              </div>

              <div className="col-md-4 mb-3">
                <Link
                  to="/admin/foods"
                  className="action-btn btn-success"
                >
                  Manage Foods
                </Link>
              </div>

              <div className="col-md-4 mb-3">
                <Link
                  to="/admin/orders"
                  className="action-btn btn-warning"
                >
                  Manage Orders
                </Link>
              </div>

            </div>
          </div>

          {/* Recent Orders */}

          <div className="dashboard-box">
            <h3>Recent Orders</h3>

            {orders.length === 0 ? (
              <p>No Orders Found</p>
            ) : (
              orders
                .slice(-5)
                .reverse()
                .map((order, index) => (
                  <div
                    key={index}
                    className="recent-order"
                  >
                    <h5>
                      {order.customer?.name}
                    </h5>

                    <p>
                      Total : ₹{order.total}
                    </p>

                    <span className="badge bg-warning">
                      {order.status}
                    </span>
                  </div>
                ))
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminDashboard;
