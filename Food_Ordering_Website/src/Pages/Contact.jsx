import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import "../Styles/Contact.css";

function Contact() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}

      <section className="contact-hero">
        <div className="container text-center">
          <h1>Contact Us</h1>

          <p>
            Have questions, feedback, or need support?
            We would love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Info */}

      <section className="contact-info-section">
        <div className="container">

          <div className="row">

            <div className="col-md-4 mb-4">
              <div className="contact-card">
                <FaPhoneAlt className="contact-icon" />

                <h4>Phone</h4>

                <p>+91 9876543210</p>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="contact-card">
                <FaEnvelope className="contact-icon" />

                <h4>Email</h4>

                <p>support@foodhub.com</p>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="contact-card">
                <FaMapMarkerAlt className="contact-icon" />

                <h4>Address</h4>

                <p>
                  Mogri, Anand,
                  Gujarat, India
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Contact Form */}

      <section className="contact-form-section">
        <div className="container">

          <div className="contact-form-box">

            <h2>Send Us a Message</h2>

            <form>

              <div className="row">

                <div className="col-md-6 mb-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Your Name"
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Your Email"
                  />
                </div>

                <div className="col-12 mb-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Subject"
                  />
                </div>

                <div className="col-12 mb-3">
                  <textarea
                    rows="5"
                    className="form-control"
                    placeholder="Write your message..."
                  ></textarea>
                </div>

                <div className="col-12">
                  <button
                    type="submit"
                    className="btn contact-btn"
                  >
                    Send Message
                  </button>
                </div>

              </div>

            </form>

          </div>

        </div>
      </section>

      {/* Social Media */}

      <section className="social-section">
        <div className="container text-center">

          <h2>Follow Us</h2>

          <div className="social-icons">

            <a href="/">
              <FaFacebook />
            </a>

            <a href="/">
              <FaInstagram />
            </a>

            <a href="/">
              <FaLinkedin />
            </a>

          </div>

        </div>
      </section>

      {/* Map */}

      <section className="map-section">
        <iframe
          title="Google Map"
          src="https://maps.google.com/maps?q=Anand,Gujarat&t=&z=13&ie=UTF8&iwloc=&output=embed"
          loading="lazy"
        ></iframe>
      </section>

      <Footer />
    </>
  );
}

export default Contact;