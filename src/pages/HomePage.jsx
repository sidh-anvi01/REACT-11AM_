// import React from 'react'

// const HomePage = ({name}) => {
//   return (
//     <div>
//       <h1>this is home page </h1>
//       <h1>{name}</h1>
//     </div>
//   )
// }

// export default HomePage



// import React from 'react'

// const HomePage = (props) => {

//  const isClicked=true


//   return (
//     <div>
//       {/* <h1>{props.name}</h1> */}
//       <h1 style={{color:!isClicked?"red":"aqua"}}>home oage</h1>
//  {isClicked ? "this is clikcked " :"this is not clicked "}

//     </div>
//   )
// }

// export default HomePage








import React from "react";

function Home() {
  const categories = [
    "Mobiles",
    "Laptops",
    "Electronics",
    "Fashion",
    "Footwear",
    "Home & Living",
    "Beauty",
    "Sports"
  ];

  const products = [
    {
      id: 1,
      name: "Wireless Earbuds",
      price: 2999,
      oldPrice: 4999,
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=500"
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 4999,
      oldPrice: 7999,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
      id: 3,
      name: "Running Shoes",
      price: 2499,
      oldPrice: 3999,
      rating: 4.4,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
      id: 4,
      name: "Backpack",
      price: 1499,
      oldPrice: 2499,
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    }
  ];

  return (
    <div style={styles.container}>

      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <span style={styles.tag}>Welcome to PerShop</span>

          <h1 style={styles.heroTitle}>
            Shop Smart,
            <br />
            Live <span style={{ color: "#ff6b35" }}>Better!</span>
          </h1>

          <p style={styles.heroText}>
            Discover amazing products at unbeatable prices.
            Your one-stop shop for everything you need.
          </p>

          <button style={styles.primaryBtn}>
            Shop Now →
          </button>
        </div>

        <div style={styles.heroImage}>
          <img
            src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=900"
            alt="Online Shopping"
            style={styles.mainImage}
          />
        </div>
      </section>

      {/* Categories */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Shop by Category</h2>

        <div style={styles.categoryContainer}>
          {categories.map((category, index) => (
            <div key={index} style={styles.categoryCard}>
              <div style={styles.categoryIcon}>
                {["📱", "💻", "🎧", "👕", "👟", "🏠", "💄", "🏀"][index]}
              </div>
              <h4>{category}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Featured Products</h2>

        <div style={styles.productContainer}>
          {products.map((product) => (
            <div key={product.id} style={styles.productCard}>

              <img
                src={product.image}
                alt={product.name}
                style={styles.productImage}
              />

              <div style={styles.productInfo}>
                <h3 style={styles.productName}>
                  {product.name}
                </h3>

                <p style={styles.rating}>
                  ⭐ {product.rating} (120 reviews)
                </p>

                <div style={styles.priceContainer}>
                  <strong>₹{product.price.toLocaleString("en-IN")}</strong>
                  <span style={styles.oldPrice}>
                    ₹{product.oldPrice.toLocaleString("en-IN")}
                  </span>
                </div>

                <button style={styles.addButton}>
                  Add to Cart
                </button>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* Discount Banner */}
      <section style={styles.discountBanner}>
        <div>
          <h2>Big Savings. Bigger Smiles!</h2>
          <p>Grab the best deals this season.</p>
        </div>

        <button style={styles.discountBtn}>
          Shop Deals →
        </button>
      </section>

      {/* Why Choose Us */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Why Choose PerShop?</h2>

        <div style={styles.features}>
          <div style={styles.featureCard}>
            <h1>🚚</h1>
            <h3>Free Shipping</h3>
            <p>Free delivery on selected orders.</p>
          </div>

          <div style={styles.featureCard}>
            <h1>💳</h1>
            <h3>Secure Payment</h3>
            <p>Safe and secure payment options.</p>
          </div>

          <div style={styles.featureCard}>
            <h1>🔄</h1>
            <h3>Easy Returns</h3>
            <p>Simple and hassle-free returns.</p>
          </div>

          <div style={styles.featureCard}>
            <h1>🎧</h1>
            <h3>24/7 Support</h3>
            <p>We are always here to help you.</p>
          </div>
        </div>
      </section>

    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    color: "#222",
    backgroundColor: "#fff",
    paddingBottom: "30px"
  },

  hero: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-around",
    flexWrap: "wrap",
    padding: "60px 7%",
    backgroundColor: "#fff1e9",
    gap: "30px"
  },

  heroContent: {
    flex: "1",
    minWidth: "280px"
  },

  tag: {
    backgroundColor: "#ffddcc",
    color: "#ff6b35",
    padding: "8px 15px",
    borderRadius: "20px",
    fontWeight: "bold"
  },

  heroTitle: {
    fontSize: "52px",
    lineHeight: "1.1",
    margin: "25px 0 15px"
  },

  heroText: {
    fontSize: "17px",
    color: "#555",
    lineHeight: "1.7",
    maxWidth: "450px"
  },

  primaryBtn: {
    backgroundColor: "#ff6b35",
    color: "white",
    border: "none",
    padding: "14px 30px",
    borderRadius: "30px",
    fontSize: "16px",
    cursor: "pointer",
    marginTop: "15px"
  },

  heroImage: {
    flex: "1",
    minWidth: "280px"
  },

  mainImage: {
    width: "100%",
    maxHeight: "330px",
    objectFit: "cover",
    borderRadius: "15px"
  },

  section: {
    padding: "35px 4%"
  },

  sectionTitle: {
    textAlign: "center",
    fontSize: "27px",
    marginBottom: "30px"
  },

  categoryContainer: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "15px"
  },

  categoryCard: {
    width: "115px",
    padding: "15px 10px",
    textAlign: "center",
    backgroundColor: "#f7f7f7",
    borderRadius: "12px",
    border: "1px solid #eee",
    cursor: "pointer"
  },

  categoryIcon: {
    fontSize: "40px"
  },

  productContainer: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "20px"
  },

  productCard: {
    width: "250px",
    border: "1px solid #eee",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 3px 10px rgba(0,0,0,0.07)"
  },

  productImage: {
    width: "100%",
    height: "200px",
    objectFit: "cover"
  },

  productInfo: {
    padding: "15px"
  },

  productName: {
    fontSize: "18px",
    margin: "5px 0"
  },

  rating: {
    color: "#e69b00",
    fontSize: "14px"
  },

  priceContainer: {
    display: "flex",
    gap: "12px",
    alignItems: "center",
    margin: "12px 0"
  },

  oldPrice: {
    textDecoration: "line-through",
    color: "#999",
    fontSize: "13px"
  },

  addButton: {
    width: "100%",
    backgroundColor: "#ff6b35",
    color: "white",
    padding: "12px",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  discountBanner: {
    margin: "15px 4%",
    padding: "35px",
    backgroundColor: "#ffe0cc",
    borderRadius: "12px",
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "20px"
  },

  discountBtn: {
    backgroundColor: "#ff6b35",
    color: "white",
    border: "none",
    padding: "13px 25px",
    borderRadius: "25px",
    cursor: "pointer"
  },

  features: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "20px"
  },

  featureCard: {
    flex: "1",
    minWidth: "180px",
    textAlign: "center",
    padding: "20px",
    backgroundColor: "#f8f8f8",
    borderRadius: "12px"
  }
};

export default Home;
