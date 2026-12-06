
import { useCallback, useEffect, useState } from "react";
import {
  FaUsers,
  FaUserShield,
  FaUser,
  FaSyncAlt,
} from "react-icons/fa";
import Swal from "sweetalert2";

import AdminSidebar from "./AdminSidebar";
import Navbar from "../Components/Navbar";

import {
  getAdminCustomers,
  updateCustomerRole,
} from "../Services/api";

import "../Styles/CustomerManagement.css";

function CustomerManagement() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [search, setSearch] = useState("");

  const loadCustomers = useCallback(async () => {
    setLoading(true);

    try {
      const response = await getAdminCustomers();

      setCustomers(Array.isArray(response) ? response : []);
    } catch (error) {
      console.error("Customer loading error:", error);

      Swal.fire({
        icon: "error",
        title: "Unable to Load Customers",
        text:
          error.response?.data?.message ||
          "Something went wrong while loading customers.",
        confirmButtonColor: "#ff6b35",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCustomers();
  }, [loadCustomers]);

  const handleRoleChange = async (customer) => {
    const nextRole =
      customer.role === "admin" ? "customer" : "admin";

    const isPromotion = nextRole === "admin";

    const result = await Swal.fire({
      title: isPromotion
        ? "Make This Customer an Admin?"
        : "Remove Admin Access?",
      text: isPromotion
        ? `Are you sure you want to promote ${customer.username} to Admin?`
        : `Are you sure you want to remove admin access from ${customer.username}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: isPromotion
        ? "Yes, Make Admin"
        : "Yes, Remove Admin",
      cancelButtonText: "Cancel",
      confirmButtonColor: isPromotion
        ? "#198754"
        : "#dc3545",
      cancelButtonColor: "#6c757d",
      reverseButtons: true,
    });

    if (!result.isConfirmed) return;

    setUpdatingId(customer.id);

    try {
      const response = await updateCustomerRole(
        customer.id,
        nextRole
      );

      await Swal.fire({
        icon: "success",
        title: "Role Updated!",
        text:
          response.message ||
          `${customer.username} is now ${
            isPromotion ? "an Admin" : "a Customer"
          }.`,
        confirmButtonColor: "#ff6b35",
      });

      await loadCustomers();
    } catch (error) {
      console.error("Role update error:", error);

      Swal.fire({
        icon: "error",
        title: "Role Update Failed",
        text:
          error.response?.data?.message ||
          "Unable to update customer role.",
        confirmButtonColor: "#ff6b35",
      });
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredCustomers = customers.filter((customer) => {
    const searchValue = search.toLowerCase().trim();

    return (
      customer.username?.toLowerCase().includes(searchValue) ||
      customer.email?.toLowerCase().includes(searchValue) ||
      customer.phone?.includes(searchValue) ||
      customer.role?.toLowerCase().includes(searchValue)
    );
  });

  const totalAdmins = customers.filter(
    (customer) => customer.role === "admin"
  ).length;

  const totalCustomers = customers.length - totalAdmins;

  return (
    <>
      <Navbar />

      <div className="admin-layout">
        <AdminSidebar />

        <main className="admin-content customer-management">
          <div className="customer-page-header">
            <div>
              <span className="customer-page-label">
                FOODHUB ADMIN PANEL
              </span>

              <h1>Customer Management</h1>

              <p>
                Manage registered customers and their account roles.
              </p>
            </div>

            <button
              type="button"
              className="btn btn-dark"
              onClick={loadCustomers}
              disabled={loading}
            >
              <FaSyncAlt className="me-2" />
              {loading ? "Loading..." : "Refresh"}
            </button>
          </div>

          <div className="customer-stat-grid">
            <div className="customer-stat-card">
              <FaUsers />
              <div>
                <h3>{loading ? "..." : customers.length}</h3>
                <p>Total Accounts</p>
              </div>
            </div>

            <div className="customer-stat-card">
              <FaUser />
              <div>
                <h3>{loading ? "..." : totalCustomers}</h3>
                <p>Customers</p>
              </div>
            </div>

            <div className="customer-stat-card">
              <FaUserShield />
              <div>
                <h3>{loading ? "..." : totalAdmins}</h3>
                <p>Admins</p>
              </div>
            </div>
          </div>

          <section className="customer-table-section">
            <div className="customer-table-header">
              <div>
                <h3>Registered Accounts</h3>
                <p>View and manage account permissions.</p>
              </div>

              <input
                type="search"
                className="form-control customer-search"
                placeholder="Search username, email, phone or role..."
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
              />
            </div>

            {loading ? (
              <div className="customer-empty-state">
                Loading customer accounts...
              </div>
            ) : filteredCustomers.length === 0 ? (
              <div className="customer-empty-state">
                <FaUsers />
                <h4>No Accounts Found</h4>
                <p>
                  No matching customer accounts were found.
                </p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table customer-table align-middle">
                  <thead>
                    <tr>
                      <th>Account</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Address</th>
                      <th>Role</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredCustomers.map((customer) => (
                      <tr key={customer.id}>
                        <td>
                          <strong>{customer.username}</strong>
                          <small className="d-block text-muted">
                            ID: {customer.id}
                          </small>
                        </td>

                        <td>{customer.email || "—"}</td>
                        <td>{customer.phone || "—"}</td>
                        <td>{customer.address || "—"}</td>

                        <td>
                          <span
                            className={`customer-role-badge ${
                              customer.role === "admin"
                                ? "role-admin"
                                : "role-customer"
                            }`}
                          >
                            {customer.role === "admin"
                              ? "Admin"
                              : "Customer"}
                          </span>
                        </td>

                        <td>
                          <button
                            type="button"
                            className={`btn btn-sm ${
                              customer.role === "admin"
                                ? "btn-outline-danger"
                                : "btn-outline-success"
                            }`}
                            disabled={updatingId === customer.id}
                            onClick={() =>
                              handleRoleChange(customer)
                            }
                          >
                            {updatingId === customer.id
                              ? "Updating..."
                              : customer.role === "admin"
                                ? "Remove Admin"
                                : "Make Admin"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </main>
      </div>
    </>
  );
}

export default CustomerManagement;
