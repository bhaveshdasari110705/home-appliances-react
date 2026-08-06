import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./Admin.css";
import {useEffect} from "react";
import { getProduct, updateProduct} from "../../services/productService";

function EditProduct() {

const { id } = useParams();

const navigate = useNavigate();
const [preview, setPreview] = useState("");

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
useEffect(() => {

    fetchProduct();

}, []);
const fetchProduct = async () => {

    try {

        const response = await getProduct(id);

        setProduct(response.data);

    }

    catch (error) {

        console.log(error);

    }

};
    const handleChange = (e) => {

    const { name, value } = e.target;

    setProduct({

        ...product,

        [name]: value

    });

};
    const handleSubmit = async (e) => {

    e.preventDefault();

    try {

        const response = await updateProduct(id, product);

        alert(response.data.message);

        navigate("/admin/product");

    }

    catch (error) {

        console.log(error);

    }

};
const handleImage = (e) => {

    const file = e.target.files[0];

    if(file){

        setProduct({

            ...product,

            image:file

        });

        setPreview(URL.createObjectURL(file));

    }

};

    return (

        <div className="add-product-page">

            <div className="add-product-card">

                <h2>Edit Product</h2>

                <form onSubmit={handleSubmit}>

                    <div className="form-group">

                        <label>Product Name</label>

                        <input
                            type="text"
                            name="name"
                            value={product.name}
                            onChange={handleChange}
                        />

                    </div>

                    <div className="form-row">

                        <div className="form-group">

                            <label>Category</label>

                            <select
                                name="category"
                                value={product.category}
                                onChange={handleChange}
                            >

                                <option>Kitchen</option>
                                <option>Laundry</option>
                                <option>Cooling</option>
                                <option>Electronics</option>

                            </select>

                        </div>

                        <div className="form-group">

                            <label>Brand</label>

                            <input
                                 type="text"
                                name="brand"
                                value={product.brand}
                                onChange={handleChange}
                            />

                        </div>

                    </div>

                    <div className="form-row">

                        <div className="form-group">

                            <label>Price</label>

                            <input
                                type="number"
                                name="price"
                                value={product.price}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="form-group">

                            <label>Stock</label>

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

            <img
                src={preview}
                alt="preview"
            />

        </div>

    )
}
                    <button
                        type="submit"
                        className="save-btn"
                    >
                        Update Product
                    </button>

                </form>

            </div>

        </div>

    );

}

export default EditProduct;