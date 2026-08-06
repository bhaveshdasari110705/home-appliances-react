import React from "react";

function Sidebar(){
    return(
        <aside className="sidebar">
            <h2>Admin Panel</h2>

            <ul>
                <li>Dashboard</li>
                <li>Products</li>
                <li>Categories</li>
                <li>Customers</li>
                <li>Orders</li>
                <li>Log out</li>
            </ul>
        </aside>
    );
}
export default Sidebar;