import React from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

function ProductDetails() {

    const { id } = useParams();

    const products = [
        {
            id: 1,
            name: "Refrigerator",
            brand: "Samsung",
            price: 24000,
            capacity: "253 Litres",
            warranty: "1 Year",
            availability: "In Stock",
            description: "High-quality double door refrigerator with inverter technology and energy saving features.",
            image: "/images/refrigerator.jpg"
        },
        {
            id: 2,
            name: "Washing Machine",
            brand: "LG",
            price: 18000,
            capacity: "7 Kg",
            warranty: "2 Years",
            availability: "In Stock",
            description: "Fully automatic washing machine with smart inverter technology.",
            image: "/images/washing-machine.jpg"
        },
        {
            id: 3,
            name: "Microwave Oven",
            brand: "IFB",
            price: 8000,
            capacity: "25 Litres",
            warranty: "1 Year",
            availability: "In Stock",
            description: "Convection microwave oven with grill and baking functions.",
            image: "/images/microwave.jpg"
        },
        {
            id: 4,
            name: "Air Conditioner",
            brand: "Voltas",
            price: 35000,
            capacity: "1.5 Ton",
            warranty: "5 Years",
            availability: "In Stock",
            description: "Energy-efficient inverter air conditioner for fast cooling.",
            image: "/images/air-conditioner.jpg"
        },
        {
            id: 5,
            name: "Television",
            brand: "Sony",
            price: 40000,
            capacity: "55 Inch",
            warranty: "2 Years",
            availability: "In Stock",
            description: "Ultra HD Smart LED TV with Android operating system.",
            image: "/images/television.jpg"
        },
        {
            id: 6,
            name: "Mixer Grinder",
            brand: "Prestige",
            price: 3500,
            capacity: "750 Watts",
            warranty: "2 Years",
            availability: "In Stock",
            description: "Powerful mixer grinder suitable for everyday kitchen use.",
            image: "/images/mixer-grinder.jpg"
        }
    ];

    const product = products.find(
        (item) => item.id === Number(id)
    );

    if (!product) {
        return <h2>Product Not Found</h2>;
    }

    return (
        <>
            <Navbar />

            <main className="product-detail-container">

                <div className="product-details">

                    <div className="product-image">
                        <img
                            src={product.image}
                            alt={product.name}
                        />
                    </div>

                    <div className="product-info">

                        <h1>{product.brand} {product.name}</h1>

                        <h2>₹{product.price}</h2>

                        <p>{product.description}</p>

                        <table>
                            <tbody>

                                <tr>
                                    <td><strong>Brand</strong></td>
                                    <td>{product.brand}</td>
                                </tr>

                                <tr>
                                    <td><strong>Capacity</strong></td>
                                    <td>{product.capacity}</td>
                                </tr>

                                <tr>
                                    <td><strong>Warranty</strong></td>
                                    <td>{product.warranty}</td>
                                </tr>

                                <tr>
                                    <td><strong>Availability</strong></td>
                                    <td>{product.availability}</td>
                                </tr>

                            </tbody>
                        </table>

                        <div className="product-buttons">

                            <Link to="/cart">
                                <button className="cart-btn">
                                    Add To Cart
                                </button>
                            </Link>

                            <Link to="/checkout">
                                <button className="buy-btn">
                                    Buy Now
                                </button>
                            </Link>

                        </div>

                    </div>

                </div>

            </main>

            <Footer />
        </>
    );
}

export default ProductDetails;