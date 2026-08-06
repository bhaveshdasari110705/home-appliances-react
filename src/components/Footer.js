import { Link } from "react-router-dom";


function Footer() {
    return (
        <footer className="footer">

            <div className="footer-container">

                <div className="footer-section">
                    <h2>HomeDeal</h2>

                    <p>
                        Your one-stop destination for premium home appliances
                        at affordable prices.
                    </p>
                </div>

                <div className="footer-section">

                    <h3>Quick Links</h3>

                    <ul>

                        <li><Link to="/">Home</Link></li>

                        <li><Link to="/products">Products</Link></li>

                        <li><Link to="/cart">Cart</Link></li>

                        <li><Link to="/orders">Orders</Link></li>

                        <li><Link to="/profile">Profile</Link></li>

                    </ul>

                </div>

                <div className="footer-section">

                    <h3>Contact Us</h3>

                    <p>📍 Surat, Gujarat, India</p>

                    <p>📧 support@homedeal.com</p>

                    <p>📞 +91 98765 43210</p>

                </div>

                <div className="footer-section">

                    <h3>Follow Us</h3>

                    <div className="social-icons">

                        <a href="#">Facebook</a>

                        <a href="#">Instagram</a>

                        <a href="#">LinkedIn</a>

                        <a href="#">YouTube</a>

                    </div>

                </div>

            </div>

            <hr />

            <div className="footer-bottom">

                <p>
                    © 2026 HomeDeal. All Rights Reserved.
                </p>

            </div>

        </footer>
    );
}

export default Footer;  