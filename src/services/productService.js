import axios from "axios";

const API_URL = "http://localhost:5000/api/products";

// Get All Products
export const getProducts = async () => {
    return await axios.get(API_URL);
};

// Get Single Product
export const getProduct = async (id) => {
    return await axios.get(`${API_URL}/${id}`);
};

// Add Product
export const addProduct = async (productData) => {

    const formData = new FormData();

    formData.append("name", productData.name);
    formData.append("category", productData.category);
    formData.append("brand", productData.brand);
    formData.append("price", productData.price);
    formData.append("stock", productData.stock);
    formData.append("capacity", productData.capacity);
    formData.append("warranty", productData.warranty);
    formData.append("color", productData.color);
    formData.append("availability", productData.availability);
    formData.append("description", productData.description);

    if (productData.image) {
        formData.append("image", productData.image);
    }

    return await axios.post(API_URL, formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

};

export const updateProduct = async (id, productData) => {

    const formData = new FormData();

    formData.append("name", productData.name);
    formData.append("category", productData.category);
    formData.append("brand", productData.brand);
    formData.append("price", productData.price);
    formData.append("stock", productData.stock);
    formData.append("capacity", productData.capacity);
    formData.append("warranty", productData.warranty);
    formData.append("color", productData.color);
    formData.append("availability", productData.availability);
    formData.append("description", productData.description);

    if (productData.image instanceof File) {
        formData.append("image", productData.image);
    }

    return axios.put(`${API_URL}/${id}`, formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
};

// Delete Product
export const deleteProduct = async (id) => {
    return await axios.delete(`${API_URL}/${id}`);
};