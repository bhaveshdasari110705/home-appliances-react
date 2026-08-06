import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";


function Cart() {

    const navigate = useNavigate();

    const [cartItems, setCartItems] = useState([
        {
            id: 1,
            name: "Samsung Refrigerator",
            brand: "Samsung",
            price: 24000,
            quantity: 1,
            image: "/images/refrigerator.jpg"
        },
        {
            id: 2,
            name: "LG Washing Machine",
            brand: "LG",
            price: 18000,
            quantity: 2,
            image: "/images/washing-machine.jpg"
        }
    ]);

    const increaseQuantity = (id) => {
        setCartItems(
            cartItems.map((item) =>
                item.id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    };

    const decreaseQuantity = (id) => {
        setCartItems(
            cartItems.map((item) =>
                item.id === id && item.quantity > 1
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            )
        );
    };

    const removeItem = (id) => {
        setCartItems(cartItems.filter((item) => item.id !== id));
    };

    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <>
            <Navbar />

            <div className="cart-container">

                <h1>Shopping Cart</h1>

                {cartItems.length === 0 ? (

                    <h2>Your Cart is Empty</h2>

                ) : (

                    <>
                        {cartItems.map((item) => (

                            <div className="cart-card" key={item.id}>

                                <img
                                    src={item.image}
                                    alt={item.name}
                                />

                                <div className="cart-info">

                                    <h3>{item.name}</h3>

                                    <p>{item.brand}</p>

                                    <h4>₹ {item.price}</h4>

                                </div>

                                <div className="quantity-box">

                                    <button
                                        onClick={() =>
                                            decreaseQuantity(item.id)
                                        }
                                    >
                                        -
                                    </button>

                                    <span>{item.quantity}</span>

                                    <button
                                        onClick={() =>
                                            increaseQuantity(item.id)
                                        }
                                    >
                                        +
                                    </button>

                                </div>

                                <h3>
                                    ₹ {item.price * item.quantity}
                                </h3>

                                <button
                                    className="remove-btn"
                                    onClick={() =>
                                        removeItem(item.id)
                                    }
                                >
                                    Remove
                                </button>

                            </div>

                        ))}

                        <div className="cart-summary">

                            <h2>Total : ₹ {total}</h2>

                            <button
                                className="continue-btn"
                                onClick={() =>
                                    navigate("/products")
                                }
                            >
                                Continue Shopping
                            </button>

                            <button
                                className="checkout-btn"
                                onClick={() =>
                                    navigate("/checkout")
                                }
                            >
                                Proceed To Checkout
                            </button>

                        </div>
                    </>
                )}

            </div>

            <Footer />
        </>
    );
}

export default Cart;