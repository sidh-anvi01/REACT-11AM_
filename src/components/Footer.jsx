
import React from "react";

function Footer() {
  return (
    <footer style={styles.footer}>

      {/* Footer Main Section */}
      <div style={styles.container}>

        {/* Brand */}
        <div style={styles.section}>
          <h2 style={styles.logo}>
            Per<span style={{ color: "#ff6b35" }}>Shop</span>
          </h2>
          <p style={styles.description}>
            Your one-stop destination for quality products
            at the best prices. Shop smart, shop easy!
          </p>
        </div>

        {/* Quick Links */}
        <div style={styles.section}>
          <h3 style={styles.heading}>Quick Links</h3>
          <a href="/" style={styles.link}>Home</a>
          <a href="/products" style={styles.link}>Products</a>
          <a href="/about" style={styles.link}>About Us</a>
          <a href="/contact" style={styles.link}>Contact Us</a>
        </div>

        {/* Customer Support */}
        <div style={styles.section}>
          <h3 style={styles.heading}>Customer Support</h3>
          <a href="/help" style={styles.link}>Help Center</a>
          <a href="/shipping" style={styles.link}>Shipping Policy</a>
          <a href="/returns" style={styles.link}>Return Policy</a>
          <a href="/faq" style={styles.link}>FAQs</a>
        </div>

        {/* Contact */}
        <div style={styles.section}>
          <h3 style={styles.heading}>Contact Us</h3>
          <p style={styles.contact}>📧 support@pershop.com</p>
          <p style={styles.contact}>📞 +91 9876543210</p>
          <p style={styles.contact}>📍 India</p>
        </div>

      </div>

      {/* Social Media */}
      <div style={styles.social}>
        <h3>Follow Us</h3>
        <div style={styles.socialLinks}>
          <a href="https://facebook.com" style={styles.socialLink}>Facebook</a>
          <a href="https://instagram.com" style={styles.socialLink}>Instagram</a>
          <a href="https://twitter.com" style={styles.socialLink}>Twitter</a>
          <a href="https://linkedin.com" style={styles.socialLink}>LinkedIn</a>
        </div>
      </div>

      {/* Copyright */}
      <div style={styles.bottom}>
        <p style={{ margin: 0 }}>
          © 2026 PerShop. All Rights Reserved.
        </p>
      </div>

    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: "#222831",
    color: "#ffffff",
    padding: "45px 40px 0",
    fontFamily: "Arial, sans-serif"
  },

  container: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "35px",
    paddingBottom: "35px"
  },

  section: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    flex: "1",
    minWidth: "180px"
  },

  logo: {
    fontSize: "28px",
    margin: "0"
  },

  description: {
    color: "#bbbbbb",
    fontSize: "14px",
    lineHeight: "1.7",
    maxWidth: "260px"
  },

  heading: {
    fontSize: "18px",
    margin: "0 0 8px"
  },

  link: {
    textDecoration: "none",
    color: "#bbbbbb",
    fontSize: "14px"
  },

  contact: {
    color: "#bbbbbb",
    fontSize: "14px",
    margin: "0"
  },

  social: {
    textAlign: "center",
    borderTop: "1px solid #444",
    padding: "25px 0"
  },

  socialLinks: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "20px",
    marginTop: "15px"
  },

  socialLink: {
    color: "#ff6b35",
    textDecoration: "none",
    fontSize: "14px"
  },

  bottom: {
    borderTop: "1px solid #444",
    textAlign: "center",
    padding: "18px",
    color: "#bbbbbb",
    fontSize: "13px"
  }
};

export default Footer;
