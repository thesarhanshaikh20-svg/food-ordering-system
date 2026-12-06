import { Link } from "react-router-dom";

import {
  FaInstagram,
  FaGithub,
  FaLinkedin,
  FaArrowRight,
} from "react-icons/fa";

import "../Styles/Footer.css";

function Footer() {
  return (
    <footer className="premium-footer">

      <div className="container">

        <div className="footer-content">

          <div className="footer-brand-section">

            <div className="footer-logo-row">

              <Link to="/" className="footer-logo">
                Food<span>Hub</span>
              </Link>

              <a
                href="#"
                className="footer-demo"
              >
                Demo
              </a>

            </div>

            <p className="footer-description">
              Order delicious meals from your favorite
              restaurants and enjoy fast delivery,
              fresh ingredients and unforgettable taste.
            </p>

            <div className="footer-socials">

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
              >
                <FaInstagram />
              </a>

              <a
                href="https://github.com/thesarhanshaikh20-svg"
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin />
              </a>

            </div>

          </div>

          <div className="footer-links">

            <h4>Explore</h4>

            <Link to="/">
              <FaArrowRight />
              Home
            </Link>

            <Link to="/menu">
              <FaArrowRight />
              Menu
            </Link>

            <Link to="/cart">
              <FaArrowRight />
              Cart
            </Link>

            <Link to="/contact">
              <FaArrowRight />
              Contact
            </Link>

          </div>

        </div>

        <div className="footer-bottom">

          <span>
            © {new Date().getFullYear()} FoodHub
          </span>

          <span>
            Built by <strong>Sarhan</strong>
          </span>

        </div>

      </div>

    </footer>
  );
}

export default Footer;