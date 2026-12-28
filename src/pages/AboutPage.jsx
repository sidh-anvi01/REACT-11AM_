
import React, { Suspense, useState } from "react";
const Navbar=React.lazy(()=>import("../components/NavBar"))
function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you! Your message has been submitted.");

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: ""
    });
  };

  return (
    <div style={styles.container}>


<Suspense fallback={<h1>this is navbar </h1>}>
  <Navbar/>
</Suspense>


      {/* Hero Section */}
      <section style={styles.hero}>
        <h1>Contact Us</h1>
        <p>
          Have a question or need help? We are always here for you.
        </p>
        <span>Home / Contact Us</span>
      </section>

      {/* Contact Information */}
      <section style={styles.infoSection}>

        <div style={styles.infoCard}>
          <div style={styles.icon}>📍</div>
          <h3>Our Location</h3>
          <p>Mohali, Punjab, India</p>
        </div>

        <div style={styles.infoCard}>
          <div style={styles.icon}>📞</div>
          <h3>Phone Number</h3>
          <p>+91 9876543210</p>
        </div>

        <div style={styles.infoCard}>
          <div style={styles.icon}>✉️</div>
          <h3>Email Address</h3>
          <p>support@pershop.com</p>
        </div>

        <div style={styles.infoCard}>
          <div style={styles.icon}>🕒</div>
          <h3>Working Hours</h3>
          <p>Monday - Saturday</p>
          <p>9:00 AM - 6:00 PM</p>
        </div>

      </section>

      {/* Contact Form */}
      <section style={styles.formSection}>

        <div style={styles.formContent}>
          <h2>Get In Touch</h2>

          <p>
            Fill out the form below and our team will get back
            to you as soon as possible.
          </p>

          <form onSubmit={handleSubmit}>

            <div style={styles.inputRow}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                style={styles.input}
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                style={styles.input}
              />
            </div>

            <div style={styles.inputRow}>
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                style={styles.input}
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
                style={styles.input}
              />
            </div>

            <textarea
              name="message"
              placeholder="Write your message here..."
              value={formData.message}
              onChange={handleChange}
              required
              rows="6"
              style={styles.textarea}
            />

            <button type="submit" style={styles.submitBtn}>
              Send Message →
            </button>

          </form>
        </div>

        {/* Side Content */}
        <div style={styles.sideContent}>
          <h2>Let's Talk!</h2>

          <p>
            Your satisfaction is our priority. Whether you have
            questions about products, orders, payments or returns,
            our support team is ready to help.
          </p>

          <h3>Why Contact Us?</h3>

          <p>✓ Product Information</p>
          <p>✓ Order Tracking</p>
          <p>✓ Returns & Refunds</p>
          <p>✓ Payment Support</p>

          <div style={styles.supportBox}>
            <h3>Need Quick Help?</h3>
            <p>Send us an email anytime.</p>
            <strong>support@pershop.com</strong>
          </div>
        </div>

      </section>

      {/* FAQ Section */}
      <section style={styles.faqSection}>
        <h2>Frequently Asked Questions</h2>

        <div style={styles.faqCard}>
          <h3>1. How can I track my order?</h3>
          <p>You can track your order from the My Orders section.</p>
        </div>

        <div style={styles.faqCard}>
          <h3>2. What is your return policy?</h3>
          <p>You can request a return according to our return policy.</p>
        </div>

        <div style={styles.faqCard}>
          <h3>3. How can I contact customer support?</h3>
          <p>You can contact us through email or the contact form.</p>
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
    paddingBottom: "40px"
  },

  hero: {
    backgroundColor: "#fff0e8",
    textAlign: "center",
    padding: "65px 20px"
  },

  heroTitle: {
    fontSize: "40px"
  },

  heroText: {
    color: "#555"
  },

  infoSection: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "20px",
    padding: "45px 5%"
  },

  infoCard: {
    flex: "1",
    minWidth: "200px",
    textAlign: "center",
    padding: "25px 15px",
    backgroundColor: "#fff",
    border: "1px solid #eee",
    borderRadius: "12px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.06)"
  },

  icon: {
    fontSize: "35px",
    marginBottom: "10px"
  },

  formSection: {
    display: "flex",
    flexWrap: "wrap",
    gap: "35px",
    padding: "40px 7%",
    backgroundColor: "#f9f9f9"
  },

  formContent: {
    flex: "2",
    minWidth: "280px",
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "12px"
  },

  inputRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "15px",
    marginBottom: "15px"
  },

  input: {
    flex: "1",
    minWidth: "150px",
    padding: "14px",
    border: "1px solid #ddd",
    borderRadius: "7px",
    fontSize: "14px",
    boxSizing: "border-box"
  },

  textarea: {
    width: "100%",
    padding: "14px",
    border: "1px solid #ddd",
    borderRadius: "7px",
    fontSize: "14px",
    resize: "vertical",
    boxSizing: "border-box",
    marginBottom: "15px"
  },

  submitBtn: {
    backgroundColor: "#ff6b35",
    color: "#fff",
    border: "none",
    padding: "14px 28px",
    borderRadius: "7px",
    fontSize: "15px",
    fontWeight: "bold",
    cursor: "pointer"
  },

  sideContent: {
    flex: "1",
    minWidth: "250px",
    padding: "25px",
    backgroundColor: "#222831",
    color: "#fff",
    borderRadius: "12px",
    lineHeight: "1.7"
  },

  supportBox: {
    backgroundColor: "#343b45",
    padding: "15px",
    borderRadius: "8px",
    marginTop: "25px"
  },

  faqSection: {
    padding: "45px 7%"
  },

  faqCard: {
    padding: "15px 20px",
    marginBottom: "15px",
    backgroundColor: "#f8f8f8",
    borderRadius: "8px",
    borderLeft: "4px solid #ff6b35"
  }

};

export default Contact;
