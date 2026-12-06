
import { useEffect, useMemo, useState } from "react";
import Swal from "sweetalert2";

import Navbar from "../Components/Navbar";
import AdminSidebar from "./AdminSidebar";

import {
  getOrders,
  getArchivedOrders,
  updateOrder,
  archiveOrder,
  restoreOrder,
} from "../Services/api";

import "../Styles/OrderManagement.css";

function OrderManagement() {
  const [orders, setOrders] = useState([]);
  const [archivedOrders, setArchivedOrders] = useState([]);
  const [activeTab, setActiveTab] = useState("active");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getOrders();

      const data = Array.isArray(response)
        ? response
        : response?.results || [];

      setOrders(data);

      localStorage.setItem("orders", JSON.stringify(data));
      window.dispatchEvent(new Event("adminDataUpdated"));
    } catch (err) {
      console.error("Orders loading error:", err);

      setOrders([]);
      setError(
        "Unable to load orders. Please make sure the backend server is running."
      );
    } finally {
      setLoading(false);
    }
  };

  const loadArchivedOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getArchivedOrders();

      const data = Array.isArray(response)
        ? response
        : response?.results || [];

      setArchivedOrders(data);
    } catch (err) {
      console.error("Archived orders loading error:", err);

      setArchivedOrders([]);
      setError(
        "Unable to load archived orders. Please check the backend."
      );
    } finally {
      setLoading(false);
    }
  };

  const loadCurrentOrders = () => {
    if (activeTab === "active") {
      loadOrders();
    } else {
      loadArchivedOrders();
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSearch("");

    if (tab === "active") {
      loadOrders();
    } else {
      loadArchivedOrders();
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Delivered":
        return "success";
      case "Cancelled":
        return "danger";
      case "Preparing":
        return "info";
      case "Out for Delivery":
        return "primary";
      default:
        return "warning";
    }
  };

  const handleStatusUpdate = async (order, status) => {
    if (order.status === status) return;

    try {
      await updateOrder(order.id, { status });

      const updatedOrders = orders.map((item) =>
        String(item.id) === String(order.id)
          ? { ...item, status }
          : item
      );

      setOrders(updatedOrders);

      localStorage.setItem(
        "orders",
        JSON.stringify(updatedOrders)
      );

      window.dispatchEvent(new Event("adminDataUpdated"));

      Swal.fire({
        icon: "success",
        title: "Order Updated",
        text: `Order #${order.id} is now ${status}.`,
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (err) {
      console.error("Status update error:", err);

      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: "Unable to update order. Please check the backend.",
      });
    }
  };

  const handleArchive = async (order) => {
    const result = await Swal.fire({
      title: "Archive Order?",
      text: `Order #${order.id} will be moved to Archived Orders. It will not be permanently deleted.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      confirmButtonText: "Yes, Archive",
      cancelButtonText: "Cancel",
    });

    if (!result.isConfirmed) return;

    try {
      await archiveOrder(order.id);

      const updatedOrders = orders.filter(
        (item) => String(item.id) !== String(order.id)
      );

      setOrders(updatedOrders);

      localStorage.setItem(
        "orders",
        JSON.stringify(updatedOrders)
      );

      window.dispatchEvent(new Event("adminDataUpdated"));

      Swal.fire({
        icon: "success",
        title: "Order Archived",
        text: `Order #${order.id} is safely archived.`,
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (err) {
      console.error("Archive order error:", err);

      Swal.fire({
        icon: "error",
        title: "Archive Failed",
        text: "Unable to archive order. Please check the backend.",
      });
    }
  };

  const handleRestore = async (order) => {
    const result = await Swal.fire({
      title: "Restore Order?",
      text: `Order #${order.id} will be moved back to Active Orders.`,
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#198754",
      confirmButtonText: "Yes, Restore",
      cancelButtonText: "Cancel",
    });

    if (!result.isConfirmed) return;

    try {
      await restoreOrder(order.id);

      setArchivedOrders((previousOrders) =>
        previousOrders.filter(
          (item) => String(item.id) !== String(order.id)
        )
      );

      window.dispatchEvent(new Event("adminDataUpdated"));

      Swal.fire({
        icon: "success",
        title: "Order Restored",
        text: `Order #${order.id} is back in Active Orders.`,
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (err) {
      console.error("Restore order error:", err);

      Swal.fire({
        icon: "error",
        title: "Restore Failed",
        text: "Unable to restore order. Please check the backend.",
      });
    }
  };

  const displayedOrders =
    activeTab === "active" ? orders : archivedOrders;

  const filteredOrders = useMemo(() => {
    const searchText = search.toLowerCase().trim();

    return displayedOrders.filter((order) => {
      const customerName = order.account_deleted
        ? "account deleted"
        : String(order.customer_name || "").toLowerCase();

      const orderId = String(order.id || "").toLowerCase();

      return (
        customerName.includes(searchText) ||
        orderId.includes(searchText)
      );
    });
  }, [displayedOrders, search]);

  const totalRevenue = orders
    .filter((order) => order.status !== "Cancelled")
    .reduce(
      (total, order) =>
        total + (Number(order.total_amount) || 0),
      0
    );

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered"
  ).length;

  return (
    <>
      <Navbar />

      <div className="admin-layout">
        <AdminSidebar />

        <div className="order-content">
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
            <div>
              <h1 className="page-title">
                🛒 Order Management
              </h1>

              <p className="text-muted mb-0">
                Manage customer orders and track delivery status.
              </p>
            </div>

            <button
              type="button"
              className="btn btn-dark"
              onClick={loadCurrentOrders}
              disabled={loading}
            >
              {loading ? "Loading..." : "↻ Refresh Orders"}
            </button>
          </div>

          {activeTab === "active" && (
            <div className="row g-3 mb-4">
              <div className="col-lg-3 col-sm-6">
                <div className="order-stats-card">
                  <h2>{orders.length}</h2>
                  <p>Total Orders</p>
                </div>
              </div>

              <div className="col-lg-3 col-sm-6">
                <div className="order-stats-card">
                  <h2>{pendingOrders}</h2>
                  <p>Pending Orders</p>
                </div>
              </div>

              <div className="col-lg-3 col-sm-6">
                <div className="order-stats-card">
                  <h2>{deliveredOrders}</h2>
                  <p>Delivered Orders</p>
                </div>
              </div>

              <div className="col-lg-3 col-sm-6">
                <div className="order-stats-card">
                  <h2>₹{totalRevenue.toLocaleString("en-IN")}</h2>
                  <p>Order Value</p>
                </div>
              </div>
            </div>
          )}

          <div className="d-flex flex-wrap gap-2 mb-3">
            <button
              type="button"
              className={`btn ${
                activeTab === "active"
                  ? "btn-dark"
                  : "btn-outline-dark"
              }`}
              onClick={() => handleTabChange("active")}
            >
              📦 Active Orders ({orders.length})
            </button>

            <button
              type="button"
              className={`btn ${
                activeTab === "archived"
                  ? "btn-dark"
                  : "btn-outline-dark"
              }`}
              onClick={() => handleTabChange("archived")}
            >
              🗄️ Archived Orders ({archivedOrders.length})
            </button>
          </div>

          <div className="search-box-card">
            <input
              type="text"
              className="form-control"
              placeholder="🔍 Search by customer name or order ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {loading ? (
            <div className="empty-orders">
              <h5>Loading Orders...</h5>
              <p>Please wait.</p>
            </div>
          ) : error ? (
            <div className="empty-orders">
              <h5>Unable to Load Orders</h5>
              <p>{error}</p>

              <button
                className="btn btn-warning"
                onClick={loadCurrentOrders}
              >
                Try Again
              </button>
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="empty-orders">
              <h3>
                {activeTab === "archived"
                  ? "🗄️ No Archived Orders"
                  : "📦 No Orders Found"}
              </h3>

              <p>
                {search
                  ? "Try another customer name or order ID."
                  : activeTab === "archived"
                  ? "Archived orders will appear here."
                  : "Customer orders will appear here."}
              </p>
            </div>
          ) : (
            <div className="orders-list">
              {filteredOrders.map((order) => (
                <div
                  key={order.id}
                  className="order-card"
                >
                  <div className="order-header">
                    <h4>Order #{order.id}</h4>

                    <div className="d-flex flex-wrap gap-2">
                      {activeTab === "archived" && (
                        <span className="badge bg-secondary">
                          Archived
                        </span>
                      )}

                      <span
                        className={`badge bg-${getStatusClass(
                          order.status
                        )}`}
                      >
                        {order.status || "Pending"}
                      </span>
                    </div>
                  </div>

                  <div className="row order-information">
                    <div className="col-md-6">
                      <h6>👤 Customer Details</h6>

                      <p>
                        <strong>Name:</strong>{" "}
                        {order.account_deleted ? (
                          <span className="text-danger fw-semibold">
                            Account Deleted
                          </span>
                        ) : (
                          order.customer_name || "N/A"
                        )}
                      </p>

                      <p>
                        <strong>Email:</strong>{" "}
                        {order.account_deleted
                          ? "N/A"
                          : order.customer_email || "N/A"}
                      </p>

                      <p>
                        <strong>Phone:</strong>{" "}
                        {order.account_deleted
                          ? "N/A"
                          : order.customer_phone || "N/A"}
                      </p>

                      <p>
                        <strong>Address:</strong>{" "}
                        {order.delivery_address || "N/A"}
                      </p>

                      {order.account_deleted && (
                        <span className="badge bg-secondary">
                          Previous customer account deleted
                        </span>
                      )}
                    </div>

                    <div className="col-md-6">
                      <h6>📋 Order Details</h6>

                      <p>
                        <strong>Total:</strong>{" "}
                        ₹{Number(order.total_amount || 0).toLocaleString("en-IN")}
                      </p>

                      <p>
                        <strong>Date:</strong>{" "}
                        {order.created_at
                          ? new Date(order.created_at).toLocaleString("en-IN")
                          : "N/A"}
                      </p>

                      {order.archived_at && (
                        <p>
                          <strong>Archived On:</strong>{" "}
                          {new Date(order.archived_at).toLocaleString("en-IN")}
                        </p>
                      )}
                    </div>
                  </div>

                  <hr />

                  <h6>🍔 Ordered Items</h6>

                  {Array.isArray(order.items) &&
                  order.items.length > 0 ? (
                    <ul className="list-group order-items-list">
                      {order.items.map((item, index) => (
                        <li
                          key={item.id || index}
                          className="list-group-item d-flex justify-content-between align-items-center"
                        >
                          <span>
                            {item.food_name || item.name || "Food Item"}
                          </span>

                          <span>
                            Qty: {item.quantity || 1}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-muted">
                      No item details available.
                    </p>
                  )}

                  <div className="order-actions">
                    {activeTab === "active" ? (
                      <>
                        <div className="order-status-control">
                          <select
                            className="form-select"
                            value={order.status || "Pending"}
                            onChange={(e) =>
                              handleStatusUpdate(
                                order,
                                e.target.value
                              )
                            }
                          >
                            <option value="Pending">Pending</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Preparing">Preparing</option>
                            <option value="Out for Delivery">
                              Out for Delivery
                            </option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </div>

                        <div className="order-delete-control">
                          <button
                            type="button"
                            className="btn btn-warning"
                            onClick={() => handleArchive(order)}
                          >
                            🗄️ Archive Order
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="order-delete-control">
                        <button
                          type="button"
                          className="btn btn-success"
                          onClick={() => handleRestore(order)}
                        >
                          ↩ Restore Order
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default OrderManagement;
