
import { NavLink } from "react-router-dom";
import {
  FaChartPie,
  FaLayerGroup,
  FaUtensils,
  FaShoppingBag,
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
  ];

  return (
    <aside className="admin-sidebar">
      <div className="sidebar-header">
        <div className="sidebar-brand-icon">🍔</div>

        <div>
          <h3>FoodHub</h3>
          <span>ADMIN PANEL</span>
        </div>
      </div>

      <div className="sidebar-section-label">
        MAIN MENU
      </div>

      <nav>
        <ul className="sidebar-menu">
          {menuItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  isActive
                    ? "sidebar-link active"
                    : "sidebar-link"
                }
              >
                <span className="sidebar-link-icon">
                  {item.icon}
                </span>

                <span>{item.label}</span>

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
