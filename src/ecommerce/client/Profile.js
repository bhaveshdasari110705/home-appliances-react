import React, { useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

function Profile() {

    const [section, setSection] = useState("profile");
    const user = JSON.parse(localStorage.getItem("user"));  
    console.log(user);

    return (
        <>
            <Navbar />

            <main className="profile-container">

                <div className="profile-sidebar">

                    <h2>My Account</h2>

                    <button onClick={() => setSection("profile")}>
                        My Profile
                    </button>

                    <button onClick={() => setSection("address")}>
                        Address
                    </button>

                    <button onClick={() => setSection("orders")}>
                        My Orders
                    </button>

                    <button onClick={() => setSection("privacy")}>
                        Privacy Policy
                    </button>

                    <button onClick={() => setSection("terms")}>
                        Terms & Conditions
                    </button>

                    <button onClick={() => setSection("about")}>
                        About Us
                    </button>

                    <button onClick={() => setSection("contact")}>
                        Contact Us
                    </button>

                    <button>
                        Logout
                    </button>

                </div>

                <div className="profile-content">

                    {section === "profile" && (
                        <>
                            <h2>My Profile</h2>

                            <p><strong>Name:</strong> {user?.name}</p>
                            <p><strong>Email:</strong> {user?.email}</p>
                            <p><strong>Mobile:</strong> {user?.mobile}</p>
                        </>
                    )}

                    {section === "address" && (
                        <>
                            <h2>Address</h2>

                            <p>
                                123, ABC Street,
                                Surat,
                                Gujarat - 395001
                            </p>
                        </>
                    )}

                    {section === "orders" && (
                        <>
                            <h2>My Orders</h2>

                            <p>You have 1 order.</p>
                        </>
                    )}

                    {section === "privacy" && (
                        <>
                            <h2>Privacy Policy</h2>

                            <p>
                                We respect your privacy. Your personal
                                information is used only for order
                                processing and delivery.
                            </p>
                        </>
                    )}

                    {section === "terms" && (
                        <>
                            <h2>Terms & Conditions</h2>

                            <p>
                                Products are subject to availability.
                                Cash on Delivery is available for eligible
                                locations. Returns are accepted according
                                to our return policy.
                            </p>
                        </>
                    )}

                    {section === "about" && (
                        <>
                            <h2>About Us</h2>

                            <p>
                                Home Appliances E-Commerce provides
                                quality home appliances at affordable
                                prices across India.
                            </p>
                        </>
                    )}

                    {section === "contact" && (
                        <>
                            <h2>Contact Us</h2>

                            <p>Email : support@homeappliances.com</p>

                            <p>Phone : +91 9876543210</p>
                        </>
                    )}

                </div>

            </main>

            <Footer />
        </>
    );
}

export default Profile;