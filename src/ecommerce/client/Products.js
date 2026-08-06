import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

function Products() {
    const [category, setCategory] = useState("All");
    const [brand, setBrand] = useState("All");
    const [sort, setSort] = useState("");

    const [searchInput, setSearchInput] = useState("");
    const [search, setSearch] = useState("");

    const handleSearch = () => {
        setSearch(searchInput);
    };

    const [products] = useState([
        {
            id: 1,
            name: "Samsung Refrigerator",
            brand: "Samsung",
            category: "Electronics",
            price: 24000,
            rating: 4,
            stock: true,
            image: "/images/refrigerator.jpg",
        },
        {
            id: 2,
            name: "LG Washing Machine",
            brand: "LG",
            category: "Laundry",
            price: 18000,
            rating: 5,
            stock: true,
            image: "/images/washing-machine.jpg",
        },
        {
            id: 3,
            name: "Microwave Oven",
            brand: "IFB",
            category: "Kitchen",
            price: 8000,
            rating: 4,
            stock: false,
            image: "/images/microwave.jpg",
        },
    ]);

    const filteredProducts = [...products]
        .filter((product) => {
            const searchMatch = product.name
                .toLowerCase()
                .includes(search.toLowerCase());

            const categoryMatch =
                category === "All" || product.category === category;

            const brandMatch =
                brand === "All" || product.brand === brand;

            return searchMatch && categoryMatch && brandMatch;
        })
        .sort((a, b) => {
            if (sort === "low") {
                return a.price - b.price;
            }

            if (sort === "high") {
                return b.price - a.price;
            }

            return 0;
        });

    return (
        <>
            <Navbar />

            <div className="products-container">

                <h1>Our Products</h1>

                <div className="product-filters">

                    <input
                        type="text"
                        placeholder="Search Products"
                        value={searchInput}
                        onChange={(e) =>
                            setSearchInput(e.target.value)
                        }
                    />

                    <button onClick={handleSearch}>
                        Search
                    </button>

                    <select
                        value={category}
                        onChange={(e) =>
                            setCategory(e.target.value)
                        }
                    >
                        <option value="All">
                            All Categories
                        </option>

                        <option value="Electronics">
                            Electronics
                        </option>

                        <option value="Laundry">
                            Laundry
                        </option>

                        <option value="Kitchen">
                            Kitchen
                        </option>
                    </select>

                    <select
                        value={brand}
                        onChange={(e) =>
                            setBrand(e.target.value)
                        }
                    >
                        <option value="All">
                            All Brands
                        </option>

                        <option value="Samsung">
                            Samsung
                        </option>

                        <option value="LG">
                            LG
                        </option>

                        <option value="IFB">
                            IFB
                        </option>
                    </select>

                    <select
                        value={sort}
                        onChange={(e) =>
                            setSort(e.target.value)
                        }
                    >
                        <option value="">
                            Sort By Price
                        </option>

                        <option value="low">
                            Low To High
                        </option>

                        <option value="high">
                            High To Low
                        </option>
                    </select>

                </div>

                <div className="products-grid">

                    {filteredProducts.length > 0 ? (

                        filteredProducts.map((product) => (

                            <div
                                className="product-card"
                                key={product.id}
                            >

                                <img
                                    src={product.image}
                                    alt={product.name}
                                />

                                <h3>{product.name}</h3>

                                <p>
                                    <strong>Brand :</strong>{" "}
                                    {product.brand}
                                </p>

                                <p>
                                    <strong>Category :</strong>{" "}
                                    {product.category}
                                </p>

                                <h4>₹{product.price}</h4>

                                <p>
                                    {"⭐".repeat(product.rating)}
                                </p>

                                <p>
                                    {product.stock
                                        ? "✅ In Stock"
                                        : "❌ Out of Stock"}
                                </p>

                                <div className="product-buttons">

                                    <Link
                                        to={`/products/${product.id}`}
                                    >
                                        <button className="details-btn">
                                            View Details
                                        </button>
                                    </Link>

                                    <button className="cart-btn">
                                        Add To Cart
                                    </button>

                                </div>

                            </div>

                        ))

                    ) : (

                        <h2 className="no-products">
                            No Products Found
                        </h2>

                    )}

                </div>

            </div>

            <Footer />
        </>
    );
}

export default Products;