
import { Link } from "react-router-dom";
import {
  FaUtensils,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaArrowRight,
  FaHeart,
} from "react-icons/fa";

import "../Styles/Footer.css";

function Footer() {
  return (
    <footer className="foodhub-footer">
      <div className="container">
        <div className="row g-4 footer-main">
          <div className="col-lg-4 col-md-6">
            <Link to="/" className="footer-brand">
              <span className="footer-brand-icon">
                <FaUtensils />
              </span>
              Food<span>Hub</span>
            </Link>

            <p className="footer-description">
              Delicious food, delivered with love.
              Enjoy your favourite meals made with
              fresh ingredients and amazing taste.
            </p>

            <div className="footer-socials">
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">
                <FaFacebookF />
              </a>

              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
                <FaInstagram />
              </a>

              <a href="https://www.twitter.com/" target="_blank" rel="noreferrer" aria-label="Twitter">
                <FaTwitter />
              </a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5 className="footer-heading">Quick Links</h5>

            <ul className="footer-links">
              <li><Link to="/"><FaArrowRight /> Home</Link></li>
              <li><Link to="/menu"><FaArrowRight /> Our Menu</Link></li>
              <li><Link to="/cart"><FaArrowRight /> My Cart</Link></li>
              <li><Link to="/my-orders"><FaArrowRight /> My Orders</Link></li>
              <li><Link to="/login"><FaArrowRight /> Login</Link></li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5 className="footer-heading">Information</h5>

            <ul className="footer-links">
              <li><Link to="/register"><FaArrowRight /> Register</Link></li>
              <li><Link to="/dashboard"><FaArrowRight /> Dashboard</Link></li>
              <li><Link to="/contact"><FaArrowRight /> Contact Us</Link></li>
            </ul>
          </div>

          <div className="col-lg-4 col-md-6">
            <h5 className="footer-heading">Contact Information</h5>

            <ul className="footer-contact">
              <li>
                <FaMapMarkerAlt />
                <span>India</span>
              </li>

              <li>
                <FaPhoneAlt />
                <span>Customer Support</span>
              </li>

              <li>
                <FaEnvelope />
                <span>foodhub@example.com</span>
              </li>
            </ul>

            <p className="footer-contact-note">
              Have questions? Visit our Contact Us page.
            </p>
          </div>
        </div>

        {/* FOOTER BOTTOM */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            © {new Date().getFullYear()} FoodHub.
            All Rights Reserved.
          </p>

          <div className="footer-developer">
            <span>
              Crafted with <FaHeart className="footer-heart" /> by
              <strong> Sarhan</strong>
            </span>

            <small>Made for the love of good food.</small>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
