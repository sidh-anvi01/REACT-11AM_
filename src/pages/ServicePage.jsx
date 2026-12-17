
import React from "react";

function Services() {

  const services = [
    {
      icon: "🚚",
      title: "Fast & Free Delivery",
      description:
        "Get your favorite products delivered to your doorstep quickly and safely."
    },
    {
      icon: "💳",
      title: "Secure Payments",
      description:
        "Enjoy safe and secure payment options for a smooth shopping experience."
    },
    {
      icon: "🔄",
      title: "Easy Returns",
      description:
        "Not satisfied with your purchase? Return eligible products easily."
    },
    {
      icon: "🎧",
      title: "24/7 Customer Support",
      description:
        "Our support team is always ready to help you with your questions."
    },
    {
      icon: "🏷️",
      title: "Best Deals & Offers",
      description:
        "Discover amazing discounts and exclusive offers on your favorite products."
    },
    {
      icon: "⭐",
      title: "Quality Products",
      description:
        "Shop confidently with a wide selection of quality products."
    }
  ];

  const steps = [
    {
      number: "01",
      icon: "🔍",
      title: "Explore Products",
      description: "Browse our wide range of products and categories."
    },
    {
      number: "02",
      icon: "🛒",
      title: "Add to Cart",
      description: "Choose your favorite products and add them to your cart."
    },
    {
      number: "03",
      icon: "💳",
      title: "Place Your Order",
      description: "Complete your purchase using a secure payment method."
    },
    {
      number: "04",
      icon: "📦",
      title: "Get Delivery",
      description: "Sit back and receive your order at your doorstep."
    }
  ];

  return (
    <div style={styles.container}>

      {/* Hero Section */}
      <section style={styles.hero}>
        <span style={styles.tag}>Our Services</span>

        <h1>
          Making Shopping
          <br />
          <span style={{ color: "#ff6b35" }}>Easy & Better!</span>
        </h1>

        <p>
          Experience convenient shopping with amazing services,
          reliable support and great deals at PerShop.
        </p>

        <button style={styles.heroButton}>
          Explore Services →
        </button>
      </section>

      {/* Services Section */}
      <section style={styles.section}>

        <h2 style={styles.heading}>What We Offer</h2>

        <p style={styles.subheading}>
          Everything you need for a smooth shopping experience.
        </p>

        <div style={styles.serviceGrid}>

          {services.map((service, index) => (
            <div key={index} style={styles.serviceCard}>

              <div style={styles.icon}>
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <a href="/contact" style={styles.learnMore}>
                Learn More →
              </a>

            </div>
          ))}

        </div>
      </section>

      {/* How It Works */}
      <section style={styles.processSection}>

        <h2 style={styles.heading}>How PerShop Works</h2>

        <p style={styles.subheading}>
          Shopping with us is simple and convenient.
        </p>

        <div style={styles.processGrid}>

          {steps.map((step, index) => (
            <div key={index} style={styles.processCard}>

              <span style={styles.number}>
                {step.number}
              </span>

              <div style={styles.processIcon}>
                {step.icon}
              </div>

              <h3>{step.title}</h3>

              <p>{step.description}</p>

            </div>
          ))}

        </div>
      </section>

      {/* Why Choose Us */}
      <section style={styles.benefitSection}>

        <div style={styles.benefitContent}>

          <span style={styles.tag}>Why Choose Us?</span>

          <h2>
            Your Shopping Experience,
            <span style={{ color: "#ff6b35" }}> Our Priority.</span>
          </h2>

          <p>
            At PerShop, we believe shopping should be simple,
            affordable and enjoyable. We focus on providing
            convenient services and customer satisfaction.
          </p>

          <div style={styles.benefitList}>
            <p>✓ Easy and convenient shopping</p>
            <p>✓ Wide range of product categories</p>
            <p>✓ Secure shopping experience</p>
            <p>✓ Helpful customer support</p>
          </div>

          <button style={styles.heroButton}>
            Start Shopping →
          </button>

        </div>

        <div style={styles.benefitImage}>
          <div style={styles.shoppingIllustration}>
            🛍️
          </div>
          <h2>Shop More. Worry Less.</h2>
          <p>Everything you need, all in one place.</p>
        </div>

      </section>

      {/* CTA Section */}
      <section style={styles.cta}>

        <h2>Ready to Start Shopping?</h2>

        <p>
          Discover amazing products and enjoy shopping with PerShop.
        </p>

        <button style={styles.ctaButton}>
          Shop Now →
        </button>

      </section>

    </div>
  );
}

const styles = {

  container: {
    fontFamily: "Arial, sans-serif",
    color: "#222",
    backgroundColor: "#fff"
  },

  hero: {
    textAlign: "center",
    padding: "80px 20px",
    backgroundColor: "#fff0e8"
  },

  tag: {
    backgroundColor: "#ffddcc",
    color: "#ff6b35",
    padding: "9px 18px",
    borderRadius: "25px",
    fontWeight: "bold",
    display: "inline-block"
  },

  heroTitle: {
    fontSize: "45px"
  },

  heroButton: {
    backgroundColor: "#ff6b35",
    color: "#fff",
    padding: "14px 28px",
    border: "none",
    borderRadius: "30px",
    fontSize: "15px",
    cursor: "pointer",
    marginTop: "15px"
  },

  section: {
    padding: "65px 6%",
    textAlign: "center"
  },

  heading: {
    fontSize: "30px",
    marginBottom: "12px"
  },

  subheading: {
    color: "#777",
    marginBottom: "40px",
    fontSize: "16px"
  },

  serviceGrid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "22px"
  },

  serviceCard: {
    flex: "1 1 260px",
    maxWidth: "320px",
    padding: "30px 22px",
    backgroundColor: "#fff",
    border: "1px solid #eee",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.06)"
  },

  icon: {
    fontSize: "45px",
    marginBottom: "15px"
  },

  learnMore: {
    color: "#ff6b35",
    textDecoration: "none",
    fontWeight: "bold"
  },

  processSection: {
    padding: "65px 6%",
    textAlign: "center",
    backgroundColor: "#f8f8f8"
  },

  processGrid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "20px"
  },

  processCard: {
    flex: "1 1 200px",
    maxWidth: "250px",
    padding: "25px 15px",
    backgroundColor: "#fff",
    borderRadius: "12px",
    position: "relative",
    border: "1px solid #eee"
  },

  number: {
    color: "#ff6b35",
    fontWeight: "bold",
    fontSize: "20px"
  },

  processIcon: {
    fontSize: "40px",
    margin: "15px 0"
  },

  benefitSection: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: "40px",
    padding: "70px 7%"
  },

  benefitContent: {
    flex: "1",
    minWidth: "280px",
    lineHeight: "1.8"
  },

  benefitList: {
    lineHeight: "1.6",
    fontWeight: "500"
  },

  benefitImage: {
    flex: "1",
    minWidth: "280px",
    minHeight: "300px",
    backgroundColor: "#fff0e8",
    borderRadius: "20px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center"
  },

  shoppingIllustration: {
    fontSize: "120px"
  },

  cta: {
    backgroundColor: "#222831",
    color: "#fff",
    textAlign: "center",
    padding: "60px 20px"
  },

  ctaButton: {
    backgroundColor: "#ff6b35",
    color: "#fff",
    border: "none",
    padding: "14px 30px",
    borderRadius: "25px",
    fontSize: "15px",
    cursor: "pointer"
  }

};

export default Services;
