import React from "react";
import { Link } from "react-router-dom";
import AdminNavbar from "../../components/admin/AdminNavbar";
import AdminSidebar from "../../components/admin/AdminSidebar";
import { useEffect, useState } from "react";
import { getProducts, deleteProduct } from "../../services/productService";
import "./Admin.css";

function Product() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetchProducts();
}, []);

const fetchProducts = async () => {
    try {
        const response = await getProducts();
        setProducts(response.data);
    } catch (error) {
        console.error(error);
    }
};

const [search, setSearch] = useState("");
const [category, setCategory] = useState("");

const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
        "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {

        const response = await deleteProduct(id);

        alert(response.data.message);

        fetchProducts();

    } catch (error) {

        console.error(error);

        alert(error.response?.data?.message || "Delete Failed");

    }

};

const filteredProducts = products.filter((product) => {

    return (

        product.name.toLowerCase().includes(search.toLowerCase()) &&

        (category === "" || product.category === category)

    );

});

  return(
    <div>
      <AdminNavbar />

      <div className="admin-layout">
        <div className="page-header">
          <h1>Products Management</h1>
          <Link to="/admin/addproduct">
              <button className="add-btn">
                Add Product
              </button>          
          </Link>
        </div>
        <div className="product-toolbar">
          <input className="search-input"
            type="text"
            placeholder="Search Products"
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
             />

        <select className="category-filter"
           value={category}
           onChange={(e)=>setCategory(e.target.value)}
        >

         <option value="">All Categories</option>

         <option value="Kitchen">Kitchen</option>

         <option value="Laundry">Laundry</option>

         <option value="Cooling">Cooling</option>

         <option value="Electronics">Electronics</option>

        </select>
        </div>
      </div>

      <div className="table-container">
        <thead className="product-table">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
       <tbody>

       {

          filteredProducts.length === 0 ?

          (

             <tr>

              <td colSpan="6">
                 No Products Found
              </td>

               </tr>

            )

             :

              (

                   filteredProducts.map((product) => (

                     <tr key={product._id}>

                     <td>{product._id}</td>

                     <td>{product.name}</td>

                     <td>{product.category}</td>

                     <td>₹{product.price}</td>

                     <td>{product.stock}</td>

                    <td>

          <Link to={`/admin/editproduct/${product._id}`}>

              <button className="edit-btn">

                Edit

              </button>

          </Link>

        <button
           className="delete-btn"
           onClick={() => handleDelete(product._id)}>

           Delete

        </button>

       </td>

      </tr>

    ))

   )  

  }

      </tbody>
      </div>
    </div>
  );
}
export default Product;