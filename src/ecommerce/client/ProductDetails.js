import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [quantity, setQuantity] = useState(1);

    const products = [
        {
            id: 1,
            name: "Samsung Refrigerator",
            brand: "Samsung",
            category: "Electronics",
            price: 24000,
            rating: 4,
            stock: true,
            image: "/images/refrigerator.jpg",
            description:
                "Energy efficient double-door refrigerator with Digital Inverter Technology and large storage capacity."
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
            description:
                "Fully automatic washing machine with Smart Inverter Technology and Turbo Wash."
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
            description:
                "25L convection microwave oven suitable for baking, grilling and reheating."
        }
    ];

    const product = products.find((item) => item.id === Number(id));

    if (!product) {
        return (
            <>
                <Navbar />
                <div className="product-not-found">
                    <h2>Product Not Found</h2>
                </div>
                <Footer />
            </>
        );
    }

    const increaseQuantity = () => {
        setQuantity(quantity + 1);
    };

    const decreaseQuantity = () => {
        if (quantity > 1) {
            setQuantity(quantity - 1);
        }
    };

    const handleAddToCart = () => {
        alert(`${quantity} item(s) added to cart`);
    };

    const handleBuyNow = () => {
        navigate("/checkout");
    };

    return (
        <>
            <Navbar />

            <div className="product-details-container">

                <div className="product-image-section">
                    <img
                        src={product.image}
                        alt={product.name}
                    />
                </div>

                <div className="product-info-section">

                    <h1>{product.name}</h1>

                    <p className="rating">
                        {"⭐".repeat(product.rating)}
                    </p>

                    <h2>₹ {product.price}</h2>

                    <p>
                        <strong>Brand :</strong> {product.brand}
                    </p>

                    <p>
                        <strong>Category :</strong> {product.category}
                    </p>

                    <p>
                        <strong>Status :</strong>{" "}
                        {product.stock ? (
                            <span style={{ color: "green" }}>
                                In Stock
                            </span>
                        ) : (
                            <span style={{ color: "red" }}>
                                Out of Stock
                            </span>
                        )}
                    </p>

                    <h3>Description</h3>

                    <p>{product.description}</p>

                    <div className="quantity-box">

                        <button onClick={decreaseQuantity}>
                            -
                        </button>

                        <span>{quantity}</span>

                        <button onClick={increaseQuantity}>
                            +
                        </button>

                    </div>

                    <div className="product-action-buttons">

                        <button
                            className="cart-btn"
                            onClick={handleAddToCart}
                        >
                            Add To Cart
                        </button>

                        <button
                            className="buy-btn"
                            onClick={handleBuyNow}
                        >
                            Buy Now
                        </button>

                    </div>

                </div>

            </div>

            <Footer />
        </>
    );
}

export default ProductDetails;