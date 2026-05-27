import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">

      <h2>
        She Can Foundation
      </h2>

      <p>
        Empowering women through education,
        leadership, and community support.
      </p>

      <div className="footer-links">

        <Link to="/">
          Home
        </Link>

        <Link to="/about">
          About
        </Link>

        <Link to="/contact">
          Contact
        </Link>

      </div>

      <p>
        © 2026 She Can Foundation.
        All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;