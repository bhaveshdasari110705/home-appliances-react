import React from "react";
import AdminNavbar from "../../components/admin/AdminNavbar";
import AdminSidebar from "../../components/admin/AdminSidebar";
import "./Admin.css";
import Navbar from "../../components/Navbar";
import { useState } from "react";
import { addProduct } from "../../services/productService";

function AddProduct() {

    const [product, setProduct] = useState({
    name: "",
    category: "",
    brand: "",
    price: "",
    stock: "",
    capacity: "",
    warranty: "",
    color: "",
    availability: "In Stock",
    description: "",
    image: ""
});

    const [preview, setPreview] = useState("");
    

    const handleChange = (e) => {
    const { name, value } = e.target;

    console.log(name, value);

    setProduct({
        ...product,
        [name]: value,
    });
};
    const handleImage = (e) => {

        const file = e.target.files[0];

        if (file) {

            setProduct({
                ...product,
                image: file
            });

            setPreview(URL.createObjectURL(file));

        }

    };

    const handleSubmit = async (e) => {


for (const key in product) {
    console.log(key, product[key]);
}

    e.preventDefault();

    try {

        const response = await addProduct(product);

        alert(response.data.message);   

        setProduct({
            name: "",
            category: "",
            brand: "",
            price: "",
            stock: "",
            capacity: "",
            warranty: "",
            color: "",
            availability: "In Stock",
            description: "",
            image: ""
        });

    }

    catch (error) {

    console.log(error);

    console.log(error.response);

    console.log(error.response?.data);

    alert(error.response?.data?.message || error.message);

}

};

    const handleReset = () => {

        setProduct({
            name: "",
            category: "",
            brand: "",
            price: "",
            stock: "",
            capacity: "",
            warranty: "",
            color: "",
            availability: "In Stock",
            description: "",
            image: null
        });

        setPreview("");

    };
    

    return (
      <>
      <AdminNavbar />
      

        <div className="add-product-page">

            <div className="add-product-card">

                <h2>Add New Product</h2>

                <form onSubmit={handleSubmit}>

                    <div className="form-group">

                        <label>Product Name *</label>

                        <input
                            type="text"
                            name="name"
                            value={product.name}
                            onChange={handleChange}
                            placeholder="Product Name"
                            required
                        />

                    </div>

                    <div className="form-row">

                        <div className="form-group">

                            <label>Category *</label>

                            <select
                                type="text"
                                name="category"
                                value={product.category}
                                onChange={handleChange}
                                required
                            >

                                <option value="">Select Category</option>
                                <option>Kitchen</option>
                                <option>Electronics</option>
                                <option>Cooling</option>
                                <option>Laundry</option>

                            </select>

                        </div>

                        <div className="form-group">

                            <label>Brand *</label>

                            <input
                                type="text"
                                name="brand"
                                value={product.brand}
                                onChange={handleChange}
                                required
                            />

                        </div>

                    </div>

                    <div className="form-row">

                        <div className="form-group">

                            <label>Price *</label>

                            <input
                                type="number"
                                name="price"
                                value={product.price}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="form-group">

                            <label>Stock *</label>

                            <input
                                type="number"
                                name="stock"
                                value={product.stock}
                                onChange={handleChange}
                            />

                        </div>

                    </div>

                    <div className="form-row">

                        <div className="form-group">

                            <label>Capacity</label>

                            <input
                                type="text"
                                name="capacity"
                                value={product.capacity}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="form-group">

                            <label>Warranty</label>

                            <input
                                type="text"
                                name="warranty"
                                value={product.warranty}
                                onChange={handleChange}
                            />

                        </div>

                    </div>

                    <div className="form-row">

                        <div className="form-group">

                            <label>Color</label>

                            <input
                                type="text"
                                name="color"
                                value={product.color}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="form-group">

                            <label>Availability</label>

                            <select
                                name="availability"
                                value={product.availability}
                                onChange={handleChange}
                            >

                                <option>In Stock</option>
                                <option>Out Of Stock</option>

                            </select>

                        </div>

                    </div>

                    <div className="form-group">

                        <label>Description</label>

                        <textarea
                            rows="5"
                            name="description"
                            value={product.description}
                            onChange={handleChange}
                        ></textarea>

                    </div>

                    <div className="form-group">

                        <label>Product Image</label>

                        <input
                            type="file"
                            name="image"
                            accept="image/*"
                            onChange={handleImage}
                        />

                    </div>

                    {

                        preview && (

                            <div className="image-preview">

                                <img src={preview} alt="preview" />

                            </div>

                        )

                    }

                    <div className="button-group">

                        <button
                            type="submit"
                            className="save-btn"
                        >
                            Save Product
                        </button>

                        <button
                            type="button"
                            className="reset-btn"
                            onClick={handleReset}
                        >
                            Reset
                        </button>

                    </div>

                </form>

            </div>

        </div>
        </>

    );

}

export default AddProduct;