import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

function Cart() {
  
  const cartItems = [
     {
            id: 1,
            name: "Samsung Refrigerator",
            price: 24000,
            quantity: 1,
            image: "/images/refrigerator.jpg"
        }
  ];
  const totalPrice=cartItems.reduce(
    (total,item) => total + item.price * item.quantity,0
  );
  return(
    <div>
      <Navbar />
      <main className="cart-container">
        <h1>Shopping Cart</h1>

        {cartItems.map((item) => (
          <div className="cart-item" key={item.id}>
            <img src={item.image} alt={item.image} />
            <div className="cart-details">
              <h2>{item.name}</h2>
              <p>{item.price}</p>
              <p>{item.quantity}</p>
            </div>
            <button className="remove-btn">
              Remove
            </button>
          </div>
        ))}
        <div className="cart-summary">
          <h2>Total : ₹{totalPrice}</h2>
          <Link to="/checkout">
          <button className="checkout-btn">
            Proceed to Checkout
          </button>
          </Link>

        </div>

      </main>
      <Footer />
    </div>
  );
}

export default Cart;