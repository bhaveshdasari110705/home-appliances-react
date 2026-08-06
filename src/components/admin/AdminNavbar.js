import React from "react";
import { Link } from "react-router-dom";
import { useState } from "react";
import "./AdminNavbar.css";


function AdminNavbar() {
    const [open, setOpen] = useState(false) ;
    return (
        <header className="admin-navbar">

            <div className="admin-logo">
                <h2>🏠 HomeDeal Admin</h2>
            </div>
            <div className="admin-nav-right">

                <button className="nav-icon">
                    🔔
                </button>

 <div className="admin-profile">

    <button
        className="admin-menu-btn"
        onClick={() => setOpen(!open)}
    >
        👤 Admin 
    </button>

    {open && (
        <div className="admin-dropdown">

            <Link to="/admin/profile">My Profile</Link>

            <Link to="/admin/profile">Account Settings</Link>

            <Link to="/admin/profile">Change Password</Link>

            <Link to="/admin/admindashboard">Dashboard</Link>


        </div>
    )}

</div>
            </div>

        </header>
    );
}

export default AdminNavbar;