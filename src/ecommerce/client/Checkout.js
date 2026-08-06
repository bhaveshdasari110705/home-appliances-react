import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";


function Orders() {

    const orders = [

        {
            id: "HD1001",
            date: "06 Aug 2026",
            image: "/images/refrigerator.jpg",
            name: "Samsung Refrigerator",
            quantity: 1,
            total: 24000,
            payment: "Cash On Delivery",
            address: "Surat, Gujarat",
            status: "Processing"
        },

        {
            id: "HD1002",
            date: "05 Aug 2026",
            image: "/images/washing-machine.jpg",
            name: "LG Washing Machine",
            quantity: 2,
            total: 36000,
            payment: "Cash On Delivery",
            address: "Surat, Gujarat",
            status: "Delivered"
        }

    ];

    return (

        <>
            <Navbar />

            <div className="orders-container">

                <h1>My Orders</h1>

                {
                    orders.length === 0 ?

                    <h2>No Orders Found</h2>

                    :

                    orders.map((order)=>(

                        <div
                            className="order-card"
                            key={order.id}
                        >

                            <img
                                src={order.image}
                                alt={order.name}
                            />

                            <div className="order-info">

                                <h3>{order.name}</h3>

                                <p>

                                    <strong>Order ID :</strong>

                                    {order.id}

                                </p>

                                <p>

                                    <strong>Date :</strong>

                                    {order.date}

                                </p>

                                <p>

                                    <strong>Quantity :</strong>

                                    {order.quantity}

                                </p>

                                <p>

                                    <strong>Total :</strong>

                                    ₹ {order.total}

                                </p>

                                <p>

                                    <strong>Payment :</strong>

                                    {order.payment}

                                </p>

                                <p>

                                    <strong>Address :</strong>

                                    {order.address}

                                </p>

                            </div>

                            <div className="order-status">

                                <span
                                    className={
                                        order.status === "Delivered"

                                        ?

                                        "delivered"

                                        :

                                        "processing"
                                    }
                                >

                                    {order.status}

                                </span>

                                <button>

                                    View Details

                                </button>

                            </div>

                        </div>

                    ))

                }

            </div>

            <Footer />
        </>

    );

}

export default Orders;