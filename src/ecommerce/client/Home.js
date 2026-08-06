import React from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Card from "../../components/Card";
import { Link,useNavigate } from "react-router-dom";
import { useState} from "react";

function Home() {
  const navigate = useNavigate();
  const [websiteRating, setWebsiteRating] = useState(0);
  const products = [
  {
    id: 1,
    name: "Samsung Refrigerator",
    price: 24999,
    image: "/images/refrigerator.jpg",
  },
  {
    id: 2,
    name: "LG Washing Machine",
    price: 18999,
    image: "/images/washing-machine.jpg",
  },
  {
    id: 3,
    name: "IFB Microwave Oven",
    price: 9999,
    image: "/images/microwave.jpg",
  },
  {
    id: 4,
    name: "Sony Smart TV",
    price: 42999,
    image: "/images/television.jpg",
  },
];

const [ratings, setRatings] = useState({});

const handleRating = (id, star) => {
  setRatings({
    ...ratings,
    [id]: star,
  });
};
  return (
    <>
      <Navbar />

     <main>

    <section className="hero">

        <div className="hero-content">

            <h1>Smart Home. Smart Living.</h1>

            <p>
                Upgrade your lifestyle with premium home appliances at
                affordable prices. Shop refrigerators, washing machines,
                air conditioners, televisions, microwaves and more.
            </p>

            <div className="hero-buttons">
                <button className="primary-btn"
                      onClick={() => {
                 if (localStorage.getItem("token")) {
                 navigate("/products");
                 } else {
                navigate("/login");
        }
    }}
>
    Shop Now  
                </button>
                
                <button className="secondary-btn"
                    onClick={() => {
        if (localStorage.getItem("token")) {
            navigate("/products");
        } else {
            navigate("/login");
        }
    }}
    >
    Explore Products
                </button>
            </div>

        </div>

        <div className="hero-image">

            <img
                src="/images/hero-home.png"
                alt="Home Appliances"
            />

        </div>

    </section>

{/* ================= Categories ================= */}

<section className="categories">

    <h2>Shop by Category</h2>

    <p>
        Find the perfect home appliance for every room in your house.
    </p>

    <div className="category-grid">

        <div className="category-card">
            <img src="/images/refrigerator.jpg" alt="Refrigerator" />
            <h3>Refrigerator</h3>
            <button>View Products</button>
        </div>

        <div className="category-card">
            <img src="/images/washing-machine.jpg" alt="Washing Machine" />
            <h3>Washing Machine</h3>
            <button>View Products</button>
        </div>

        <div className="category-card">
            <img src="/images/microwave.jpg" alt="Microwave Oven" />
            <h3>Microwave Oven</h3>
            <button>View Products</button>
        </div>

        <div className="category-card">
            <img src="/images/air-conditioner.jpg" alt="Air Conditioner" />
            <h3>Air Conditioner</h3>
            <button>View Products</button>
        </div>

        <div className="category-card">
            <img src="/images/television.jpg" alt="Television" />
            <h3>Television</h3>
            <button>View Products</button>
        </div>

        <div className="category-card">
            <img src="/images/mixer-grinder.jpg" alt="Mixer Grinder" />
            <h3>Mixer Grinder</h3>
            <button>View Products</button>
        </div>

    </div>

</section>
<section className="featured-products">

  <h2>Featured Products</h2>

  <div className="product-grid">

    {products.map((product) => (

      <div className="product-card" key={product.id}>

        <img
          src={product.image}
          alt={product.name}
        />

        <h3>{product.name}</h3>

        <h4>₹{product.price.toLocaleString()}</h4>

        <div className="rating">

          {[1,2,3,4,5].map((star)=>(
            <span
              key={star}
              onClick={()=>handleRating(product.id,star)}
            >
              {star <= (ratings[product.id] || 0) ? "★" : "☆"}
            </span>
          ))}

        </div>

        <div className="product-buttons">

          <Link to={`/products/${product.id}`}>
            <button className="details-btn">
              View Details
            </button>
          </Link>

          <button className="cart-btn">
            Add To Cart
          </button>

        </div>

      </div>

    ))}

  </div>

</section>
{/* ================= Why Choose Us ================= */}

<section className="why-choose-us">

    <h2>Why Choose Us</h2>

    <p>
        We provide high-quality home appliances with trusted service and affordable prices.
    </p>

    <div className="features-grid">

        <div className="feature-card">
            <div className="feature-icon">🚚</div>
            <h3>Free Delivery</h3>
            <p>
                Enjoy free and fast delivery on eligible home appliance orders.
            </p>
        </div>

        <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>Warranty</h3>
            <p>
                All products come with manufacturer warranty for peace of mind.
            </p>
        </div>

        <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Best Price</h3>
            <p>
                Get premium quality appliances at competitive prices.
            </p>
        </div>

        <div className="feature-card">
            <div className="feature-icon">📞</div>
            <h3>24/7 Support</h3>
            <p>
                Our customer support team is always ready to help you.
            </p>
        </div>

    </div>

</section>
{/* ================= Rate Us ================= */}

<section className="rate-us">

    <h2>Rate Our Website</h2>

    <p>
        Your feedback helps us improve your shopping experience.
    </p>

    <div className="website-rating">

        {[1,2,3,4,5].map((star)=>(
            <span
                key={star}
                onClick={()=>setWebsiteRating(star)}
            >
                {star <= websiteRating ? "★" : "☆"}
            </span>
        ))}

    </div>

    <h3>
        {websiteRating > 0
            ? `Thank you for giving us ${websiteRating} Star${websiteRating > 1 ? "s" : ""}!`
            : "Click on the stars to rate us."
        }
    </h3>

</section>
{/* ================= Newsletter ================= */}

<section className="newsletter">

    <h2>Subscribe to Our Newsletter</h2>

    <p>
        Get updates on new products, special offers, and exclusive discounts.
    </p>

    <div className="newsletter-box">

        <input
            type="email"
            placeholder="Enter your email address"
        />

        <button>
            Subscribe
        </button>

    </div>

</section>

</main>

      <Footer />
    </>
  );
}

export default Home;