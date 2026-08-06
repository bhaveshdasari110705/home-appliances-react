import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useState } from "react";

function Checkout() {
 
  const navigate = useNavigate();

  const [name,setName] = useState("");
  const [mobile,setMobile] = useState("");
  const [email,setEmail] = useState("");
  const [address,setAddress] = useState("");
  const [city,setCity] = useState("");
  const [state,setState] = useState("");
  const [pincode,setPincode] = useState("");
  const [payment,setPayment] = useState("Cash on Delivery");

  const total =24000;
  function placeOrder(e) {
    e.preventdefault();

    if(
       !name ||
       !mobile ||
       !email ||
       !address ||
       !city ||
       !state ||
       !pincode
    )
     {
            alert("Please fill all fields.");
            return;
        }

        alert("Order Placed Successfully!");

        navigate("/orders");

  }
  return(
    <div>
      <Navbar />

      <main className="checkout-container">
        <h1>Checkout</h1>
        <form className="checkout-form" onSubmit={placeOrder}>
          <h2>Customer Details</h2>
          <label>Full Name: 
          <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e)=> setName(e.target.value)}
          />
          </label>
          <br />
          <label>Mobile
          <input
          type="text"
          placeholder="Enter Mobile Number"
          value={mobile}
          onChange={(e)=> setMobile(e.target.value)}
          />
          </label>
          <br />
          <label>Email
          <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e)=> setEmail(e.target.value)}
          />
          </label>
          <br />
          <h2>Deliver Address</h2>
          <label>Full Adress</label>
          <textarea
          placeholder="Enter Full Address"
          rows="4"
          value={address}
          onChange={(e)=> setAddress(e.target.value)}
          ></textarea>
          <br />
          <label>City
          <input
            type="text"
            placeholder="City"
            value={city}
            onChange={(e)=> setCity(e.target.value)}
           />
           </label>
           <label>State
           <input
            type="text"
            placeholder="State"
            value={state}
            onChange={(e)=> setState(e.target.value)}
           />
           </label>
           <label>Pincode
           <input
            type="number"
            placeholder="Pincode"
            value={pincode}
             maxLength="6"
    onChange={(e) => {
        const value = e.target.value;

        if (/^\d{0,6}$/.test(value)) {
            setPincode(value);
        }
    }}
           />
           </label>
           <h2>Payment Method</h2>
           <div className="payment-method">
            <label>
            <input
              type="radio"
              checked
              readOnly 
              /> Cash On Delivery (COD)
              </label>
              <div className="order-summary">
                <h2>Order Summary</h2>
                <p>Product : Samsung Refrigerator</p>
                <p>Quantity : 1</p>
                <h3>Total : ₹{total}</h3>
              </div>
              <div className="checkout-buttons">
                <Link to="/cart">
                <button type="button">
                Back To Cart
                </button>
                </Link>

                <Link to="/orders">
                <button type="submit">
                Place Order
                </button>
                </Link>

              </div>
              </div>              
        </form>
      </main>
      <Footer />
    </div>
  )
}

export default Checkout;