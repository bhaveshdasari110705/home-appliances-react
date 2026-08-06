import React from "react";
import "./Admin.css";
import AdminNavbar from "../../components/admin/AdminNavbar";
import { useState } from "react";

function Orders() {
  const [search, setSearch] = useState("");
  const [status,setStatus] = useState("");

  return(
    <div className="orders-page">
      <AdminNavbar />
      <div className="orders-card">
        <h2>Orders Management</h2>
        <div className=""order-filter>
          <input className="search-input" 
            type="text"
            placeholder="Search Order"
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
            />
            <select value={status} onChange={(e)=>setStatus(e.target.value)} className="status-filter">
              <option value="">All Status</option>
              <option>Pending</option>
              <option>Processing</option>
              <option>Shipped</option>
              <option>Delivered</option>
              <option>Cancelled</option>
            </select>
        </div>  
        <table>
          <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan="6" className="empty-table">
                No orders available.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Orders;