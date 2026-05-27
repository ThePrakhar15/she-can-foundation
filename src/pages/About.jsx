import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function About() {
  return (
    <div>

      <Navbar />

      <section className="about-section">

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac"
            alt="Women Team"
          />
        </div>

        <div className="about-content">

          <h2>
            About She Can Foundation
          </h2>

          <p>
            She Can Foundation is dedicated to empowering women
            through education, leadership, mentorship, and
            skill development initiatives.

            Our mission is to create opportunities that help
            women become independent, confident, and successful.
          </p>

          <button>
            Join Our Mission
          </button>

        </div>

      </section>

      <Footer />

    </div>
  );
}

export default About;