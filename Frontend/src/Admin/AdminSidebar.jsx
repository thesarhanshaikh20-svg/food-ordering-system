
import { NavLink } from "react-router-dom";
import {
  FaChartPie,
  FaLayerGroup,
  FaUtensils,
  FaShoppingBag,
  FaUsers,
} from "react-icons/fa";

import "../Styles/AdminSidebar.css";

function AdminSidebar() {
  const menuItems = [
    {
      path: "/admin",
      label: "Dashboard",
      icon: <FaChartPie />,
      end: true,
    },
    {
      path: "/admin/categories",
      label: "Categories",
      icon: <FaLayerGroup />,
    },
    {
      path: "/admin/foods",
      label: "Foods",
      icon: <FaUtensils />,
    },
    {
      path: "/admin/orders",
      label: "Orders",
      icon: <FaShoppingBag />,
    },
    {
      path: "/admin/customers",
      label: "Customers",
      icon: <FaUsers />,
    },
  ];

  return (
    <aside className="admin-sidebar">
      <div className="sidebar-header">
        <div className="sidebar-brand-icon">
          <img src="/logo.svg" alt="FoodHub Logo" />
        </div>

        <div className="sidebar-brand-text">
          <h3>FoodHub</h3>
          <span>ADMIN PANEL</span>
        </div>
      </div>

      <div className="sidebar-section-label">MAIN MENU</div>

      <nav className="sidebar-navigation" aria-label="Admin navigation">
        <ul className="sidebar-menu">
          {menuItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  isActive ? "sidebar-link active" : "sidebar-link"
                }
              >
                <span className="sidebar-link-icon">{item.icon}</span>

                <span className="sidebar-link-text">{item.label}</span>

                <span className="sidebar-active-indicator" />
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <span className="sidebar-status-dot" />
        <span>Admin Workspace</span>
      </div>
    </aside>
  );
}

export default AdminSidebar;
