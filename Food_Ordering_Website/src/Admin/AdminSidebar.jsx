import { Link } from "react-router-dom";

function AdminSidebar() {
  return (
    <div
      className="bg-dark text-white p-3"
      style={{
        minHeight: "100vh",
        width: "250px",
      }}
    >
      <h3 className="text-warning mb-4">Admin Panel</h3>

      <ul className="nav flex-column">
        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/admin">
            📊 Dashboard
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/admin/categories">
            📂 Categories
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/admin/foods">
            🍔 Foods
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/admin/orders">
            🛒 Orders
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default AdminSidebar;
