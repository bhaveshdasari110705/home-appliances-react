import { NavLink } from "react-router-dom";
import "./AdminSidebar.css";

function AdminSidebar() {
    return (
        <aside className="admin-sidebar">

            <NavLink
                to="/admin/admindashboard"
                className="sidebar-link"
            >
                🏠 Dashboard
            </NavLink>

            <NavLink
                to="/admin/product"
                className="sidebar-link"
            >
                📦 Products
            </NavLink>

            <NavLink
                to="/admin/addproduct"
                className="sidebar-link"
            >
                ➕ Add Product
            </NavLink>

            <NavLink
                to="/admin/categories"
                className="sidebar-link"
            >
                📂 Categories
            </NavLink>

            <NavLink
                to="/admin/customers"
                className="sidebar-link"
            >
                👥 Customers
            </NavLink>

            <NavLink
                to="/admin/orders"
                className="sidebar-link"
            >
                🛒 Orders
            </NavLink>

            <NavLink
                to="/admin/login"
                className="sidebar-link logout"
            >
                🚪 Logout
            </NavLink>

        </aside>
    );
}

export default AdminSidebar;