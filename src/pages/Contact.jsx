import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contact() {

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <Navbar />

      <section className="contact-section">

        <h1>Contact Us</h1>

        <p>
          We'd love to hear from you.
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Enter your name"
            required
          />

          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <textarea
            rows="5"
            placeholder="Enter your message"
            required
          ></textarea>

          <button type="submit">
            Submit
          </button>

        </form>

        {submitted && (
          <h3 className="success-message">
            Form Submitted Successfully!
          </h3>
        )}

      </section>

      <Footer />
    </div>
  );
}

export default Contact;