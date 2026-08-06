import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

function Orders() {
  const orders = [
    {
      id: "ORD1001",
      product: "Samsung Refrigerator",
      image: "/images/refrigerator.jpg",
      quantity: 1,
      total: 24000,
      payment: "Cash On Delivery",
      date: "31-07-2026",
      status: "Pending"
    }
  ];
  return (
    <div>
      <Navbar />
      <main className="orders-container">
      <h1>My Orders</h1>
      {orders.map((order)=> (
        <div className="order-card" key={order.id}>
          <img src={order.image} alt={order.product} />
        <div className="order-details">
          <h2>{order.product}</h2>
          <p><strong>Order ID :</strong> {order.id}</p>
          <p><strong>Quantity :</strong> {order.quantity}</p>
          <p><strong>Total :</strong> {order.total}</p>
          <p><strong>Payment :</strong> {order.payment}</p>
          <p><strong>Order Date :</strong> {order.date}</p>
          <p>
            <strong>Status :</strong>
            <span className="pending">
              {order.status}
            </span>
            <div className="order-button">
              <Link to="/products/1">
              <button className="view-btn">
                View Product
              </button>
              </Link>
            </div>
          </p>
        </div>

        </div>
      ))}
      </main>
      <Footer />
    </div>
  );
}

export default Orders;