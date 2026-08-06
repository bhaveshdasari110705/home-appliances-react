import React from "react";
import AdminNavbar from "../../components/admin/AdminNavbar";
import AdminSidebar from "../../components/admin/AdminSidebar";
import "./Admin.css";

function AdminDashboard() {

    return (
        <>
            <AdminNavbar />

            <div className="admin-layout">

                <AdminSidebar />

                <main className="admin-content">

                    <h1>Dashboard</h1>

                    <div className="dashboard-cards">

                        <div className="dashboard-card">
                            <h3>Total Products</h3>
                            <h2>--</h2>
                        </div>

                        <div className="dashboard-card">
                            <h3>Total Orders</h3>
                            <h2>--</h2>
                        </div>

                        <div className="dashboard-card">
                            <h3>Total Customers</h3>
                            <h2>--</h2>
                        </div>

                        <div className="dashboard-card">
                            <h3>Total Revenue</h3>
                            <h2>₹ --</h2>
                        </div>

                    </div>

                    <div className="dashboard-section">

                        <h2>Recent Activity</h2>

                        <p>No recent activity available.</p>

                    </div>

                    <div className="dashboard-section">

                        <h2>System Status</h2>

                        <p>Backend : Not Connected</p>

                        <p>Database : Not Connected</p>

                    </div>

                </main>

            </div>

        </>
    );

}

export default AdminDashboard;  