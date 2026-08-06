import React, { useState } from "react";
import "./Admin.css";
import AdminNavbar from "../../components/admin/AdminNavbar";

function AdminProfile() {

    const [admin, setAdmin] = useState({
        name: "",
        email: "",
        phone: "",
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    const handleChange = (e) => {

        const { name, value } = e.target;

        setAdmin({
            ...admin,
            [name]: value
        });

    };

    const handleSubmit = (e) => {

        e.preventDefault();

        alert("Profile Updated Successfully");

    };

    return (
        <>
         <AdminNavbar />
        <div className="profile-page">
            <div className="profile-card">

                <h2>Admin Profile</h2>

                <div className="profile-image">

                    <img
                        src="https://via.placeholder.com/120"
                        alt="Admin"
                    />

                </div>

                <form onSubmit={handleSubmit}>

                    <div className="form-group">

                        <label>Name</label>

                        <input
                            type="text"
                            name="name"
                            value={admin.name}
                            onChange={handleChange}
                        />

                    </div>

                    <div className="form-group">

                        <label>Email</label>

                        <input
                            type="email"
                            name="email"
                            value={admin.email}
                            onChange={handleChange}
                        />

                    </div>

                    <div className="form-group">

                        <label>Phone</label>

                        <input
                            type="tel"
                            name="phone"
                            value={admin.phone}
                            onChange={handleChange}
                        />

                    </div>

                    <hr />

                    <h3>Change Password</h3>

                    <div className="form-group">

                        <label>Current Password</label>

                        <input
                            type="password"
                            name="currentPassword"
                            value={admin.currentPassword}
                            onChange={handleChange}
                        />

                    </div>

                    <div className="form-group">

                        <label>New Password</label>

                        <input
                            type="password"
                            name="newPassword"
                            value={admin.newPassword}
                            onChange={handleChange}
                        />

                    </div>

                    <div className="form-group">

                        <label>Confirm Password</label>

                        <input
                            type="password"
                            name="confirmPassword"
                            value={admin.confirmPassword}
                            onChange={handleChange}
                        />

                    </div>

                    <button
                        className="save-btn"
                        type="submit"
                    >
                        Update Profile
                    </button>

                </form>

            </div>

        </div>
        </>

    );

}

export default AdminProfile;