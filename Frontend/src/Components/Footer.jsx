import { Link } from "react-router-dom";

import {
  FaInstagram,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import "../Styles/Footer.css";

function Footer() {
  return (
    <footer className="modern-footer">

      <div className="container">

        <div className="footer-content">

          <Link to="/" className="footer-logo">
            Food<span>Hub</span>
          </Link>

          <p className="footer-tagline">
            Fresh food. Fast delivery. Better experience.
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

        <div className="footer-bottom">
          © {new Date().getFullYear()} FoodHub • Built by Sarhan
        </div>

      </div>

    </footer>
  );
}

export default Footer;