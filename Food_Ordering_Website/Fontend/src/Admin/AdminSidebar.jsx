import { Link, useLocation } from "react-router-dom";

import "../Styles/AdminSidebar.css";

function AdminSidebar() {
  const location = useLocation();

  return (
    <div className="admin-sidebar">
      <div className="sidebar-header">
        <h3>🍔 Admin Panel</h3>
      </div>

      <ul className="sidebar-menu">

        <li>
          <Link
            to="/admin"
            className={
              location.pathname === "/admin"
                ? "sidebar-link active"
                : "sidebar-link"
            }
          >
            📊 Dashboard
          </Link>
        </li>

        <li>
          <Link
            to="/admin/categories"
            className={
              location.pathname === "/admin/categories"
                ? "sidebar-link active"
                : "sidebar-link"
            }
          >
            📂 Categories
          </Link>
        </li>

        <li>
          <Link
            to="/admin/foods"
            className={
              location.pathname === "/admin/foods"
                ? "sidebar-link active"
                : "sidebar-link"
            }
          >
            🍔 Foods
          </Link>
        </li>

        <li>
          <Link
            to="/admin/orders"
            className={
              location.pathname === "/admin/orders"
                ? "sidebar-link active"
                : "sidebar-link"
            }
          >
            🛒 Orders
          </Link>
        </li>

      </ul>
    </div>
  );
}

export default AdminSidebar;