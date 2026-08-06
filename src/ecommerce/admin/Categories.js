import React, { useState } from "react";
import "./Admin.css";
import AdminNavbar from "../../components/admin/AdminNavbar";

function Categories() {

    const [categoryName, setCategoryName] = useState("");
    const [brandName, setBrandName] = useState("");
    const [search, setSearch] = useState("");

    const handleSubmit = (e) => {

        e.preventDefault();

        if (categoryName === "" || brandName === "") {

            alert("Please fill all fields.");

            return;

        }

        alert("Category & Brand Saved Successfully");

        setCategoryName("");
        setBrandName("");

    };

    return (

        <div className="category-page">
          <AdminNavbar />
            <div className="category-card">

                <h2>Category & Brand Management</h2>

                <form onSubmit={handleSubmit}>

                    <div className="form-row">

                        <div className="form-group">

                            <label>Category Name</label>

                            <input
                                type="text"
                                placeholder="Enter Category"
                                value={categoryName}
                                onChange={(e)=>setCategoryName(e.target.value)}
                            />

                        </div>

                        <div className="form-group">

                            <label>Brand Name</label>

                            <input
                                type="text"
                                placeholder="Enter Brand"
                                value={brandName}
                                onChange={(e)=>setBrandName(e.target.value)}
                            />

                        </div>

                    </div>

                    <button
                        type="submit"
                        className="save-btn"
                    >
                        Save
                    </button>

                </form>

            </div>

            <div className="category-table">

                <div className="table-header">

                    <h3>Category List</h3>

                    <input
                        type="text"
                        placeholder="Search Category / Brand"
                        value={search}
                        onChange={(e)=>setSearch(e.target.value)}
                        className="search-input"
                    />

                </div>

                <table>

                    <thead>

                        <tr>

                            <th>ID</th>

                            <th>Category</th>

                            <th>Brand</th>

                            <th>Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        <tr>

                            <td
                                colSpan="4"
                                className="empty-table"
                            >
                                No categories and brands available.
                            </td>

                        </tr>

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default Categories;