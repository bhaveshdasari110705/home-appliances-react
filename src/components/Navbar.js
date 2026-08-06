import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("user"));
    setUser(loggedUser);
  }, []);

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">🏠 HomeDeal</Link>
      </div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/products">Products</Link></li>
        <li><Link to="/categories">Categories</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>

        {!user ? (
          <>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/register">Register</Link></li>
          </>
        ) : (
          <>
            <li><Link to="/orders">My Orders</Link></li>
            <li><Link to="/profile">My Profile</Link></li>
          </>
        )}

        <li><Link to="/cart">🛒 Cart</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;