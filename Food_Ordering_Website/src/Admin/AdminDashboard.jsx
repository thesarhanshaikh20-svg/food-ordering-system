import { Link } from "react-router-dom";

import Navbar from "../Components/Navbar";
import AdminSidebar from "./AdminSidebar";

function AdminDashboard() {
  const categories = JSON.parse(localStorage.getItem("categories")) || [];

  const foods = JSON.parse(localStorage.getItem("foods")) || [];

  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  const totalRevenue = orders.reduce(
    (total, order) => total + (order.total || 0),
    0,
  );

  return (
    <>
      <Navbar />

      <div className="d-flex">
        <AdminSidebar />

        <div className="container-fluid p-4">
          <h1 className="fw-bold mb-4">📊 Admin Dashboard</h1>

          <div className="row">
            <div className="col-md-3 mb-4">
              <div className="card bg-primary text-white shadow border-0">
                <div className="card-body text-center">
                  <h1>🍔</h1>
                  <h2>{foods.length}</h2>
                  <p>Total Foods</p>
                </div>
              </div>
            </div>

            <div className="col-md-3 mb-4">
              <div className="card bg-success text-white shadow border-0">
                <div className="card-body text-center">
                  <h1>📂</h1>
                  <h2>{categories.length}</h2>
                  <p>Total Categories</p>
                </div>
              </div>
            </div>

            <div className="col-md-3 mb-4">
              <div className="card bg-warning text-dark shadow border-0">
                <div className="card-body text-center">
                  <h1>🛒</h1>
                  <h2>{orders.length}</h2>
                  <p>Total Orders</p>
                </div>
              </div>
            </div>

            <div className="col-md-3 mb-4">
              <div className="card bg-danger text-white shadow border-0">
                <div className="card-body text-center">
                  <h1>💰</h1>
                  <h2>₹{totalRevenue}</h2>
                  <p>Total Revenue</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}

          <div className="card shadow border-0 mb-4">
            <div className="card-header bg-dark text-white">Quick Actions</div>

            <div className="card-body">
              <div className="row">
                <div className="col-md-4 mb-3">
                  <Link
                    to="/admin/categories"
                    className="btn btn-primary w-100"
                  >
                    Manage Categories
                  </Link>
                </div>

                <div className="col-md-4 mb-3">
                  <Link to="/admin/foods" className="btn btn-success w-100">
                    Manage Foods
                  </Link>
                </div>

                <div className="col-md-4 mb-3">
                  <Link to="/admin/orders" className="btn btn-warning w-100">
                    Manage Orders
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Statistics */}

          <div className="row">
            <div className="col-md-6 mb-4">
              <div className="card shadow border-0">
                <div className="card-body">
                  <h4 className="mb-3">🍔 Food Statistics</h4>

                  <p>
                    Total Foods:
                    <strong> {foods.length}</strong>
                  </p>

                  <p>
                    Total Categories:
                    <strong> {categories.length}</strong>
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6 mb-4">
              <div className="card shadow border-0">
                <div className="card-body">
                  <h4 className="mb-3">🛒 Order Statistics</h4>

                  <p>
                    Total Orders:
                    <strong> {orders.length}</strong>
                  </p>

                  <p>
                    Revenue:
                    <strong> ₹{totalRevenue}</strong>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Orders */}

          <div className="card shadow border-0">
            <div className="card-body">
              <h4 className="mb-3">Recent Orders</h4>

              {orders.length === 0 ? (
                <p>No Orders Found</p>
              ) : (
                orders
                  .slice(-5)
                  .reverse()
                  .map((order, index) => (
                    <div key={index} className="border-bottom pb-2 mb-2">
                      <strong>{order.customer?.name}</strong>
                      <br />₹{order.total}
                      <span className="ms-2 badge bg-warning">
                        {order.status}
                      </span>
                    </div>
                  ))
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminDashboard;
