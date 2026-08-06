import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useParams } from "react-router-dom";

function Products(){
  const [search,setSearch] = useState("");

  const products =[
    {
      id:1,
      name:"Refrigerator",
      price: 24000,

      category: "Electronics",
      rating: "⭐⭐⭐⭐☆",
      image: "/images/refrigerator.jpg"
    },

     {
            id: 2,
            name: "Washing Machine",
            price: 18000,
            category: "Laundry",
            rating: "⭐⭐⭐⭐⭐",
            image: "/images/washing-machine.jpg"
        },
         {
            id: 3,
            name: "Microwave Oven",
            price: 8000,
            category: "Kitchen",
            rating: "⭐⭐⭐⭐☆",
            image: "/images/microwave.jpg"
        },
        {
            id: 4,
            name: "Air Conditioner",
            price: 35000,
            category: "Cooling",
            rating: "⭐⭐⭐⭐⭐",
            image: "/images/air-conditioner.jpg"
        },
        {
            id: 5,
            name: "Television",
            price: 40000,
            category: "Electronics",
            rating: "⭐⭐⭐⭐☆",
            image: "/images/television.jpg"
        },
        {
            id: 6,
            name: "Mixer Grinder",
            price: 3500,
            category: "Kitchen",
            rating: "⭐⭐⭐⭐☆",
            image: "/images/mixer-grinder.jpg"
        }
  ];

  const filterdProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
);
return(
  <>
  <Navbar />
  <div className="products-container">
    <h1>Our Products</h1>

    <input
          type="text"
          placeholder="Search Products"
          className="search-box"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
    />
    <div className="product-grid">
      {filterdProducts.map((product) => (
           <div className="product-card" key={product.id}>

            <img src={product.image} alt={product.name}/>
            <h3>{product.name}</h3>
                        
                        <p className="price"><label className="tag">Price:</label> ₹{product.price}</p>

                        <p className="category"><label className="tag">category:</label> {product.category}</p>

                        <p className="rating"><label className="tag">rating:</label> {product.rating}</p>

                        <div className="product-buttons">

        <Link to={`/products/${product.id}` }>

            <button className="details-btn">
                View Details
            </button>

        </Link>
<Link to="/cart">
       <button className="cart-btn">  
            Add To Cart 
        </button>
        </Link> 
        </div>
           </div>
      ))}
    </div>
          <Footer />

  </div>
</>
);
}
export default Products;  